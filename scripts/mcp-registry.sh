#!/usr/bin/env bash
# Depuis le dépôt, sans effet de publication sauf avec la commande explicite publish.
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
manifest=integrations/seeklon/server.json
proof=public/.well-known/mcp-registry-auth
api='https://registry.modelcontextprotocol.io/v0.1/servers?search=com.seeklon%2Frecruitment'
mode=${1:-check}
case "$mode" in check|verify|publish|status) ;; *) echo 'Usage: mcp-registry.sh [check|verify|publish|status]' >&2; exit 2 ;; esac

status() {
    curl -qfsS --max-time 15 "$api" | jq -e --slurpfile expected "$manifest" '
      .servers[] | select(.server == $expected[0])
      | select(._meta["io.modelcontextprotocol.registry/official"] | .status == "active" and .isLatest == true)'
}
if [[ "$mode" == status ]]; then status; exit; fi

cmp "$manifest" public/.well-known/mcp/server.json
jq -e '.name == "com.seeklon/recruitment" and .remotes == [{"type":"streamable-http","url":"https://www.seeklon.com/mcp"}]' "$manifest" >/dev/null
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
export HOME="$tmp"
mcp-publisher validate "$manifest" --offline
mcp-publisher validate "$manifest"
if [[ "$mode" == check ]]; then exit; fi

# Le registre ne suit aucune redirection, y compris vers www.
result=$(curl -qfsS --max-time 10 --max-filesize 4096 -A mcp-registry/1.0 -H 'Accept: text/plain' \
    -o "$tmp/proof" -w '%{http_code} %{content_type}' https://seeklon.com/.well-known/mcp-registry-auth)
echo "seeklon.com $result"
[[ "$result" =~ ^200\ text/plain(\;|$) ]] || exit 1
cmp "$proof" "$tmp/proof"
code=$(curl -qfsS --max-time 10 -o "$tmp/server.json" -w '%{http_code}' https://www.seeklon.com/.well-known/mcp/server.json)
[[ "$code" == 200 ]] || exit 1
cmp "$manifest" "$tmp/server.json"
if [[ "$mode" == verify ]]; then exit; fi

# Ne jamais réémettre une version déjà enregistrée.
curl -qfsS --max-time 15 "$api" | jq -e --slurpfile m "$manifest" '
  .servers | all(.server.name != $m[0].name or .server.version != $m[0].version)' >/dev/null
pem=${SEEKLON_MCP_PEM:?Chemin absolu du PEM Ed25519 dédié à Seeklon, hors Git}
pub=$(openssl pkey -in "$pem" -pubout -outform DER | tail -c 32 | openssl base64 -A)
printf 'v=MCPv1; k=ed25519; p=%s\n' "$pub" | cmp - "$proof"
# Fournir la graine en hexadécimal par un tube, jamais dans les arguments ou un fichier du dépôt.
openssl pkey -in "$pem" -outform DER | tail -c 32 | xxd -p -c 32 |
    mcp-publisher login http --domain seeklon.com --private-key-file /dev/stdin
mcp-publisher validate "$manifest" --online
mcp-publisher publish "$manifest"
status || { echo 'Envoi accepté. Vérifier la visibilité avec status avant toute autre action.' >&2; exit 1; }
