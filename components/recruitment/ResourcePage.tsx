import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import ClosingCta from '@/components/home/ClosingCta'
import { pageMetadata } from '@/lib/metadata'
import { romeSource } from '@/lib/recruitment/sources'
import { SITE_URL } from '@/lib/site'
import { emails, guide, offer, requirements, roles, type Role } from '@/lib/recruitment/catalog'
import { guides, paths, sections, updated, type Section, type Detail } from './pages'

const link = 'text-azure-deep underline decoration-azure/40 underline-offset-4 hover:decoration-current'
const heading = 'mb-4 mt-9 text-[26px] font-medium leading-tight tracking-tight'
const row = 'border-b border-[#D6D8DE] py-4'
const sorted = [...roles].sort((a, b) => a.title.localeCompare(b.title, 'fr'))
const roleBySlug = new Map(roles.map(r => [r.slug, r]))

function info(section: Section, role?: Role) {
  const path = '/' + section + (role ? '/' + role.slug : '')
  const [title, description] = !role ? sections[section] : section === 'metiers'
    ? [role.title + ' : fiche de poste, missions et compétences', 'Missions et entretien pour le métier « ' + role.title + ' ». Comment évaluer les compétences pour ' + role.mission + ' ?']
    : [role.title + ' · Trois modèles d’offre', 'Rédigez une offre pour le poste « ' + role.title + ' ». Trois exemples à personnaliser avec votre contexte, vos conditions de travail et vos critères.']
  return { path, title, description }
}

// Une page est indexable si et seulement si elle figure dans le sitemap (pages.ts).
export function metadataFor(section: Section, role?: Role) {
  const page = info(section, role)
  return {
    ...pageMetadata({ ...page, locale: 'fr', languagePaths: { fr: page.path }, type: role ? 'article' : 'website' }),
    ...(!paths.includes(page.path) ? { robots: { index: false, follow: true } } : {}),
  }
}

function Guides({ section }: { section: Section }) {
  const items = guides[section]
  if (!items) return null
  return <div className="mt-9">
    <h2 className="mb-3 text-xl font-medium">À lire sur le blog Seeklon</h2>
    <ul className="list-disc space-y-2 pl-5">
      {items.map(([slug, label]) => <li key={slug}><Link className={link} href={'/blog/' + slug}>{label}</Link></li>)}
    </ul>
  </div>
}

function Sources({ items }: { items: Role[] }) {
  const unique = Array.from(new Map(items.flatMap(item => item.sources).map(s => [s.url, items.length > 1 && s.url === romeSource.url ? romeSource : s])).values())
  return <aside className="mt-10 border-t border-[#D6D8DE] pt-6 text-sm text-ink-soft">
    <h2 className="mb-2 text-base font-medium text-ink">Sources et méthode</h2>
    <p>Rédaction Seeklon du <time dateTime={updated}>21 décembre 2026</time>. Les exemples, questions et critères sont des propositions éditoriales à vérifier avec l’équipe qui recrute.</p>
    {unique.length > 0 && <ul className="mt-3 space-y-3">
      {unique.map(source => <li key={source.url}>
        <a className={link} href={source.url}>{source.name}</a> · {source.license} · {source.scope} · {source.updated}
        <br />{source.usage} (consulté le {source.consulted})
      </li>)}
    </ul>}
  </aside>
}

function Templates({ role }: { role: Role }) {
  return <>
    <p>Exemples fictifs à adapter. Ces modèles ne constituent pas des postes ouverts.</p>
    {role.variants.map((text, i) => <details className={row} open={i === 0} key={i}>
      <summary className="cursor-pointer">
        <strong className="font-medium">Modèle {i + 1}</strong> · {text}
      </summary>
      <p className="my-5 max-w-3xl whitespace-pre-line rounded-xl bg-[#EEF4FF] p-5">{offer(role, { variant: i })}</p>
      <Link className={link} href={'/outils-recrutement?metier=' + role.slug + '&modele=' + (i + 1)}>Adapter ce modèle</Link>
    </details>)}
    <p className="mt-7"><Link className={link} href={'/metiers/' + role.slug}>Consulter la fiche métier et préparer l’entretien</Link></p>
  </>
}

function Profile({ role }: { role: Role }) {
  const req = requirements(role)
  return <>
    <p className="text-ink-soft">{[role.sector, role.rome && 'ROME ' + role.rome, role.aliases.join(', ')].filter(Boolean).join(' · ')}</p>
    {role.description && <blockquote className="mt-4 max-w-3xl border-l-2 border-azure pl-4">
      « {role.description} » <cite className="text-sm not-italic text-ink-soft">Extrait du ROME, France Travail</cite>
    </blockquote>}
    <h2 className={heading}>Missions et cadre de travail</h2>
    <ul className="mb-3 list-disc pl-5">
      <li className="first-letter:uppercase">{role.mission}</li>
      <li className="first-letter:uppercase">{role.secondary}</li>
    </ul>
    <p className="first-letter:uppercase">{role.conditions}</p>
    {role.training && <p className="mt-3">Parcours indicatif · {role.training}</p>}
    {role.evolution && <p>Évolution possible · {role.evolution}</p>}
    <dl className="mt-5">
      {[
        ['Prérequis à valider', req.required], ['Compétences appréciées', req.optional],
        ['Acquis possibles après l’embauche', req.learn], ['Outils', role.tools],
        ['Comportement observable', [role.behavior]], ['À clarifier', req.clarify],
      ].map(([label, values]) => <div key={String(label)} className={row + ' grid gap-2 md:grid-cols-[32%_1fr]'}>
        <dt className="font-medium">{label}</dt>
        <dd>{Array.isArray(values) && values.join(' · ')}</dd>
      </div>)}
    </dl>
    <h2 className={heading}>Préparer l’entretien</h2>
    <p className="max-w-3xl whitespace-pre-line">{guide(role)}</p>
    <details className={row}>
      <summary className="cursor-pointer text-azure-deep">Préparer une étude de cas</summary>
      <p className="mt-4 max-w-3xl whitespace-pre-line">{guide(role, 1)}</p>
    </details>
    <h2 className={heading}>Rémunération</h2>
    <p className="mb-6">{role.salary || 'Aucun chiffre suffisamment documenté dans cette base pour ce métier.'} <Link className={link} href="/salaires">Vérifier le périmètre</Link></p>
    <Link className={link} href={'/modeles-offres-emploi/' + role.slug}>Voir trois exemples d’offre pour ce métier</Link>
  </>
}

function Directory({ section }: { section: Section }) {
  if (section === 'modeles-emails-recrutement') return <>
    <p>Remplacez les champs entre crochets. Pour un retour, citez un élément observé pendant l’échange et reliez-le à un besoin du poste. Retirez les remarques sur la vie privée et les comparaisons avec d’autres personnes.</p>
    {emails.map(email => <details className={row} id={email.slug} key={email.slug}>
      <summary className="cursor-pointer font-medium">{email.title}</summary>
      <p className="mt-4 whitespace-pre-line">{email.body}</p>
    </details>)}
  </>
  if (section === 'salaires') return <>
    <h2 className="mb-4 text-2xl">Définir une base comparable</h2>
    <p>Un salaire net mensuel observé chez les salariés en poste ne permet pas de déduire le brut annuel proposé à l’embauche. Distinguez fixe, primes et variable. Comparez les mêmes durées de travail, lieux, statuts et niveaux de responsabilité.</p>
    <h2 className={heading}>Renseigner l’offre</h2>
    <p>« Pour [durée du travail], le fixe se situe entre [minimum] et [maximum] € bruts annuels sur [nombre] mois. Le variable dépend de [critères et échéances]. » Faites valider les bornes par la paie en vérifiant les minima applicables et les salaires internes.</p>
    <h2 className={heading}>Données disponibles</h2>
    {!roles.some(r => r.salary) && <p>Aucune référence chiffrée suffisamment précise pour le moment.</p>}
    {sorted.filter(r => r.salary).map(r => <p key={r.slug} className={row}><Link className={link} href={'/metiers/' + r.slug}>{r.title}</Link> · {r.salary}</p>)}
  </>
  if (section === 'fiches-de-poste') return <>
    <h2 className="text-2xl">Le canevas à remplir en réunion</h2>
    <ol className="mt-4 list-decimal space-y-3 pl-5">
      <li>Finalité. « À la fin du premier trimestre, l’équipe pourra [résultat observable]. » Indiquez qui validera ce résultat.</li>
      <li>Travail réel. Reprenez la semaine passée et listez les tâches récurrentes, les urgences et les interlocuteurs de chacune.</li>
      <li>Décisions. Pour chaque tâche, indiquez ce que la personne peut décider seule et le seuil qui nécessite une validation.</li>
      <li>Prérequis. Repérez la première tâche à réaliser en autonomie. Pour les autres, nommez le collègue qui assurera la formation.</li>
      <li>Conditions. Renseignez lieu, horaires, déplacements, équipement et budget salarial. Datez la validation.</li>
    </ol>
    <h2 className={heading}>Exemple en maintenance</h2>
    <p>Remplacez « gérer les pannes » par « localiser le défaut, consigner le diagnostic dans le journal d’intervention et prévenir le responsable de ligne avant toute remise en service ». Vérifiez qui autorise la reprise et quelles habilitations correspondent aux interventions prévues.</p>
    <p className="mt-5"><Link className={link} href="/metiers/technicien-maintenance">Examiner la fiche de maintenance</Link></p>
  </>
  if (section === 'questions-entretien') return <>
    <p>Posez la même question de départ à chaque personne. Demandez ensuite quelle information lui manque et comment elle vérifierait le résultat. Notez les faits entendus avant d’en discuter en équipe.</p>
    {sorted.map(r => <details className={row} key={r.slug}>
      <summary className="cursor-pointer"><strong className="font-medium">{r.title}</strong> · {r.question}</summary>
      <p className="my-3">{r.evidence}</p>
      <Link className={link} href={'/metiers/' + r.slug}>Voir le guide complet</Link>
    </details>)}
  </>
  return <ul className="grid gap-x-8 md:grid-cols-2">
    {sorted.map(role => <li key={role.slug} className={row}>
      <Link className={link + ' text-xl'} prefetch={false} href={'/' + section + '/' + role.slug}>{role.title}</Link>
      <p className="mt-2 text-base text-ink-soft first-letter:uppercase">{section === 'metiers' ? role.mission : role.variants[0].split('.')[0]}</p>
    </li>)}
  </ul>
}

export function ResourcePage({ locale, section, role, children }: { locale: string; section: Section; role?: Role; children?: React.ReactNode }) {
  if (locale !== 'fr') notFound()
  setRequestLocale(locale)
  const { path, title, description } = info(section, role)
  const url = SITE_URL + path
  const trail = [['Accueil', ''], [sections[section][0], '/' + section]]
  if (role) trail.push([role.title, path])
  const organization = { '@type': 'Organization', name: 'Seeklon', url: SITE_URL }
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [organization, {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, route], i) => ({ '@type': 'ListItem', name, position: i + 1, item: SITE_URL + route })),
    }, role ? {
      '@type': 'Article', headline: title, description, mainEntityOfPage: url, dateModified: updated, author: organization,
      about: { '@type': 'DefinedTerm', name: role.title, alternateName: role.aliases, termCode: role.rome },
    } : section === 'outils-recrutement' ? {
      '@type': 'SoftwareApplication', name: title, operatingSystem: 'Web', applicationCategory: 'BusinessApplication',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, url,
    } : { '@type': 'WebPage', name: title, url, description, dateModified: updated }],
  }
  const related = role && roleBySlug.get(role.related)
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
    <article className="mx-auto max-w-[1160px] px-4 pt-28 [overflow-wrap:anywhere] md:px-10 md:pt-36">
      <nav aria-label="Fil d’Ariane" className="mb-5 flex flex-wrap gap-2 text-sm text-ink-soft">
        {trail.map(([text, route], i) => i === trail.length - 1 ? <span key={route} aria-current="page">{text}</span> :
          <span key={route}><Link className="hover:underline" href={route || '/'}>{text}</Link> /</span>)}
      </nav>
      <h1 className="text-balance text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.045em]">{title}</h1>
      {!role && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{description}</p>}
      <div className="mt-8 rounded-[24px] border border-white bg-white/90 p-5 text-[17px] leading-relaxed md:p-10">
        {children ?? (role ? (section === 'metiers' ? <Profile role={role} /> : <Templates role={role} />) : <Directory section={section} />)}
        {!(role && section === 'metiers') && <Guides section={section} />}
        {related && <p className="mt-5">Métier connexe · <Link className={link} href={'/metiers/' + related.slug}>{related.title}</Link></p>}
        <Sources items={role ? [role] : section === 'modeles-emails-recrutement' ? [] : roles} />
      </div>
      <nav aria-label="Ressources de recrutement" className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
        {Object.entries(sections).filter(([key]) => role || key !== section).map(([key, [name]]) =>
          <Link className={link} key={key} href={'/' + key}>{name}</Link>)}
        <Link href="/documentation/mcp" className={link}>Connecter un assistant IA</Link>
      </nav>
    </article>
    <ClosingCta placement="recruitment" />
  </>
}

export function detailPage(section: Detail) {
  type Props = { params: { locale: string; slug: string } }
  function Page({ params }: Props) {
    const role = roleBySlug.get(params.slug)
    if (!role) notFound()
    return <ResourcePage locale={params.locale} role={role} section={section} />
  }
  function generateMetadata({ params }: Props) {
    const role = roleBySlug.get(params.slug)
    return role ? metadataFor(section, role) : {}
  }
  return { Page, generateMetadata }
}
