"""Rebuild or audit public data snapshots with Python 3.10+ and its standard library."""
import argparse
import csv
import hashlib
import io
import json
import re
import urllib.request
import zipfile
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "lib" / "recruitment"
ARCHIVES = {
    "rome": ("https://api.francetravail.fr/api-nomenclatureemploi/v1/open-data/csv",
             "df8f0effa686fe8df6df6edfa0144b7ffef1999889f6022c02c964903fa098ad"),
    "insee": ("https://api.insee.fr/melodi/file/DS_DERA_PRIVE_ANNUEL/DS_DERA_PRIVE_ANNUEL_2025_CSV_FR",
              "287d3851cd42e515dd73b528748383eceaba5560b6a13804dc322c5e93ed8571")
}


def archive(name, cache):
    url, expected = ARCHIVES[name]
    path = cache / f"{expected}.zip" if cache else None
    if path and path.is_file():
        blob = path.read_bytes()
    else:
        with urllib.request.urlopen(url, timeout=60) as response:
            blob = response.read(32_000_000)
    actual = hashlib.sha256(blob).hexdigest()
    if expected != actual:
        raise ValueError(f"{name}: received {actual}, review release and mapping before updating digest")
    if path and not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(blob)
    return zipfile.ZipFile(io.BytesIO(blob))


def records(archive, file, sep=","):
    with archive.open(file) as raw:
        yield from csv.DictReader(io.TextIOWrapper(raw, encoding="utf-8-sig"), delimiter=sep)


def tidy(text):
    return " ".join(text.replace("''", "’").split())


def directory(rome):
    def rows(name):
        return records(rome, f"unix_{name}_v463_utf8.csv")

    jobs = {row["code_rome"]: dict(rome=row["code_rome"], title=tidy(row["libelle_rome"]),
                                   description="", skills=[], aliases=[])
            for row in rows("referentiel_code_rome")}
    if len(jobs) != 1923 or "10/12/2026" not in rome.read("version.txt").decode():
        raise ValueError("Unexpected ROME edition")
    for row in rows("texte"):
        if row["libelle_type_texte"] == "definition" and row["position_phrase"] in {"1", "2"}:
            job = jobs[row["code_rome"]]
            # Exclude an unqualified regulatory statement from the occupational summary.
            if job["rome"] == "I1506" and row["position_phrase"] == "1":
                continue
            sentence = tidy(row["libelle_texte"])
            if sentence and sentence[-1] not in ".!?…:":
                sentence += "."
            job["description"] = tidy(job["description"] + " " + sentence)
    for row in rows("referentiel_appellation"):
        job = jobs[row["code_rome"]]
        alias = tidy(row["libelle_appellation_long"])
        if (row["peu_usite"] != "O" and alias and alias != job["title"]
                and alias not in job["aliases"] and len(job["aliases"]) < 5):
            job["aliases"].append(alias)
    labels = {row["code_ogr"]: tidy(row["libelle_competence"])
              for row in rows("referentiel_competence")}
    for row in rows("liens_rome_referentiels"):
        if row["code_compo_bloc"] == "5" and row["code_rubrique"] == "1":
            skills = jobs[row["code_rome"]]["skills"]
            skill = labels[row["code_ogr"]]
            if skill and skill not in skills and len(skills) < 6:
                skills.append(skill)
    targets = {(row["code_rome"], row["code_rome_cible"]) for row in rows("rubrique_mobilite")}
    for job in jobs.values():
        if not (job["title"] and job["description"] and job["skills"]):
            raise ValueError(f"Incomplete record {job['rome']}")
    return jobs, targets


def salaries(insee):
    def rows(name):
        return records(insee, f"DS_DERA_PRIVE_ANNUEL_2025_{name}.csv", ";")

    labels = {row["COD_MOD"]: tidy(row["LIB_MOD"])
              for row in rows("metadata") if row["COD_VAR"] == "PCS_ESE"}
    values = {}
    for row in rows("data"):
        if (row["DERA_MEASURE"] != "SALAIRE_NET_EQTP_MENSUEL_MOYENNE"
                or row["UNIT_MEASURE"] != "XDC" or row["TIME_PERIOD"] != "2025"
                or row["FREQ"] != "A" or row["GEO"] != "F" or row["GEO_OBJECT"] != "FRANCE"
                or any(row[k] != "_T" for k in ("ACTIVITY", "AGE", "NUMBER_EMPL", "SEX", "WKTIME", "QUANTILE"))):
            continue
        code = row["PCS_ESE"]
        if row["OBS_VALUE"] and re.fullmatch(r"[0-9]{3}[A-Z]", code):
            amount = Decimal(row["OBS_VALUE"])
            if code in values or not amount.is_finite() or amount <= 0:
                raise ValueError(f"Invalid observation for {code}")
            values[code] = {"pcs": code, "label": labels[code], "netMonthly": str(amount)}
    return values


def selected(jobs, targets, wages):
    result = {}
    with (HERE / "sources-map.csv").open(encoding="utf-8") as file:
        for row in csv.DictReader(file):
            slug, code, target = row["slug"], row["rome"], row["target"]
            if slug in result or not re.fullmatch("[a-z0-9-]+", slug):
                raise ValueError(slug)
            item = {}
            if code:
                job = jobs[code]
                if (code, target) not in targets or not row["training"]:
                    raise ValueError(f"Review training and mobility {code} → {target}")
                item.update(rome=code, title=job["title"], description=job["description"],
                            training=row["training"], evolution=jobs[target]["title"])
            if row["pcs"]:
                item["wage"] = wages[row["pcs"]]
            if not item:
                raise ValueError(f"No data for {slug}")
            result[slug] = item
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Local directory outside Git for pinned releases")
    parser.add_argument("--check", action="store_true", help="Compare snapshots without writing")
    args = parser.parse_args()
    jobs, targets = directory(archive("rome", args.cache))
    refs = selected(jobs, targets, salaries(archive("insee", args.cache)))
    for name, data in [("directory", list(jobs.values())), ("references", refs)]:
        path = OUT / (name + ".json")
        payload = (json.dumps(data, ensure_ascii=False, indent=2 if name == "references" else None,
                              separators=(",", ":")) + "\n").encode()
        if args.check:
            if path.read_bytes() != payload:
                raise ValueError(f"Out of date: {path}")
        else:
            path.write_bytes(payload)
        print(name, len(data), len(payload), "bytes")
    print("ROME links", sum("rome" in x for x in refs.values()), "salary groups",
          sum("wage" in x for x in refs.values()))


if __name__ == "__main__":
    main()
