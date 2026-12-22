import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import ClosingCta from '@/components/home/ClosingCta'
import { McpCode, McpFile } from '@/components/recruitment/McpDocs'
import { pageMetadata } from '@/lib/metadata'
import { SITE_URL } from '@/lib/site'
import { tools } from '@/lib/recruitment/tools'
import { roles, emails } from '@/lib/recruitment/catalog'

const title = 'Serveur MCP Seeklon pour le recrutement'
const description = 'Connectez ChatGPT, Claude ou un autre assistant au serveur MCP public de Seeklon : fiches métier sourcées, modèles d’offres, guides d’entretien et e-mails RH, sans compte.'
const endpoint = SITE_URL + '/mcp'
const link = 'text-azure-deep underline decoration-azure/40 underline-offset-4 hover:decoration-current'
const heading = 'mb-4 mt-10 text-[26px] font-medium leading-tight tracking-tight'

export const metadata = pageMetadata({ title, description, path: '/documentation/mcp', locale: 'fr', languagePaths: { fr: '/documentation/mcp' } })

export default function Page({ params }: { params: { locale: string } }) {
  if (params.locale !== 'fr') notFound()
  setRequestLocale('fr')
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Seeklon', url: SITE_URL },
      { '@type': 'SoftwareApplication', name: 'Seeklon Recruitment MCP', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', url: SITE_URL + '/documentation/mcp', offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Documentation MCP', item: SITE_URL + '/documentation/mcp' }] },
    ],
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
    <article className="mx-auto max-w-[1160px] px-4 pt-28 [overflow-wrap:anywhere] md:px-10 md:pt-36">
      <h1 className="text-balance text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.045em]">{title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{description}</p>
      <div className="mt-8 rounded-[24px] border border-white bg-white/90 p-5 text-[17px] leading-relaxed md:p-10">
        <h2 className="mb-4 text-[26px] font-medium tracking-tight">Adresse du serveur</h2>
        <McpCode item="endpoint" label="Copier l’adresse">{endpoint}</McpCode>
        <p className="mt-4">Transport Streamable HTTP, protocole MCP 2026-07-28 avec compatibilité 2025-11-25 et antérieures. Lecture seule, sans authentification ni compte. Les réponses ne contiennent aucune donnée de candidat et aucun appel ne crée, publie ou envoie quoi que ce soit.</p>
        <p className="mt-3">Contenu actuel · {roles.length} métiers rédigés, {roles.length * 3} modèles d’offres, {emails.length} modèles d’e-mails, deux formats de guide d’entretien par métier et l’annuaire ROME 4.0 de France Travail pour les autres intitulés.</p>

        <h2 className={heading}>Connecter un assistant</h2>
        <h3 className="mt-4 text-xl font-medium">ChatGPT</h3>
        <p>En mode développeur, ouvrez Paramètres → Plugins, choisissez « Ajouter un serveur MCP personnalisé », saisissez l’adresse ci-dessus avec l’authentification « Aucune », puis créez le plugin. Le dépôt dans le répertoire public de ChatGPT n’a pas encore été effectué.</p>
        <h3 className="mt-6 text-xl font-medium">Claude</h3>
        <p>Paramètres → Connecteurs → « Ajouter un connecteur personnalisé », puis collez l’adresse du serveur.</p>
        <h3 className="mt-6 text-xl font-medium">Codex, Cursor et clients compatibles</h3>
        <McpCode item="config" label="Copier la configuration">{JSON.stringify({ mcpServers: { seeklon: { url: endpoint } } }, null, 2)}</McpCode>

        <h2 className={heading}>Exemples de demandes</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>« Rédige une offre pour un développeur Python senior à Paris dans une PME de la finance. » L’assistant appelle <code>generate_job_description</code>, puis adapte le texte.</li>
          <li>« Quelles questions poser à un chef de chantier en entretien ? » L’assistant appelle <code>generate_interview_guide</code>.</li>
          <li>« Quel est le salaire d’un infirmier en France ? » L’assistant appelle <code>get_salary_benchmark</code>, qui précise que la moyenne Insee concerne une catégorie et non un poste.</li>
          <li>« Écris un e-mail pour reporter un entretien. » L’assistant appelle <code>generate_recruitment_email</code> avec la situation <code>report</code>.</li>
        </ul>

        <h2 className={heading}>Outils disponibles</h2>
        <dl>
          {Object.entries(tools).map(([name, [text, example]]) => <div key={name} className="grid gap-2 border-b border-[#D6D8DE] py-4 md:grid-cols-[34%_1fr]">
            <dt className="font-mono text-[15px]">{name}</dt>
            <dd>{text}<br /><span className="text-sm text-ink-soft">Exemple · <code>{JSON.stringify(example)}</code></span></dd>
          </div>)}
        </dl>

        <h2 className={heading}>Limites et sources</h2>
        <p>Les modèles d’offres sont des exemples à adapter et ne correspondent à aucun poste ouvert. Les repères de salaire proviennent de l’Insee et décrivent une catégorie socioprofessionnelle en France. Les codes et définitions de métiers proviennent du ROME 4.0 de France Travail. Chaque réponse liste ses sources, leur licence et leur date.</p>
        <p className="mt-3">Fichiers de découverte · <McpFile className={link} href="/llms.txt">llms.txt</McpFile> · <McpFile className={link} href="/openapi.json">OpenAPI de l’API REST</McpFile> · <McpFile className={link} href="/.well-known/mcp/server.json">server.json</McpFile></p>
        <p className="mt-3">Utilisation sans compte. Pour centraliser les candidatures et comparer les CV selon les critères définis, vous pouvez poursuivre dans Seeklon. <Link className={link} href="/outils-recrutement">Essayer le générateur en ligne</Link></p>
      </div>
    </article>
    <ClosingCta placement="mcp_docs" />
  </>
}
