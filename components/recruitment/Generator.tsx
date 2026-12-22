'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Copy, Download, Search } from 'lucide-react'
import { offer, roles, search, type Options, type Role } from '@/lib/recruitment/catalog'
import { readConsent, trackEvent } from '@/lib/analytics'
import SignupLink from '@/components/SignupLink'
import LoginLink from '@/components/LoginLink'
import { Link } from '@/i18n/navigation'

const control = 'mt-1.5 block min-h-11 w-full rounded-[10px] border border-[#D6D8DE] bg-white px-3 py-2 text-base font-normal text-ink focus:border-azure'
const action = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-azure-deep px-5 py-3 text-white hover:bg-[#08459E]'
const secondary = 'inline-flex items-center gap-2 rounded-[10px] bg-[#EEF4FF] px-4 py-3 text-azure-deep hover:bg-[#D8E6FB]'
const label = 'block min-w-0 text-[15px] font-medium'
const sorted = [...roles].sort((a, b) => a.title.localeCompare(b.title, 'fr'))

function track(event: 'open' | 'generate' | 'resume' | 'copy', role: string) {
  if (readConsent()?.status !== 'accepted') return
  // The job comes from our own list, never from what the visitor typed.
  trackEvent('generator_' + event, { job_role: role })
  void fetch('/api/recruitment', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, role }), keepalive: true, credentials: 'omit',
  }).catch(() => {})
}

function initial(role: Role, variant = 0): Options {
  return {
    sector: role.sector, variant, location: '', size: '', context: '',
    contract: role.slug === 'charge-communication' ? 'Alternance' : 'CDI',
    level: '', missions: [role.mission, role.secondary].join('\n'), skills: role.skills.join(', '),
  }
}

function RolePicker({ role, onChoose }: { role: Role; onChoose: (role: Role) => void }) {
  const [query, setQuery] = useState(role.title)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const results = !query || query === role.title ? sorted : search(query)
  const choose = (item: Role) => {
    onChoose(item)
    setQuery(item.title)
    setOpen(false)
  }
  useEffect(() => {
    if (open) document.getElementById('choice-' + active)?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  return <div className="relative sm:col-span-2" onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setQuery(role.title)
      setOpen(false)
    }
  }}>
    <label htmlFor="job" className={label}>Métier</label>
    <Search className="pointer-events-none absolute left-3 top-10 text-ink-faint" size={18} aria-hidden />
    <input id="job" role="combobox" aria-controls="job-list" aria-autocomplete="list" aria-expanded={open}
      aria-activedescendant={open && results.length ? 'choice-' + active : undefined}
      className={control + ' !pl-10'} autoComplete="off" maxLength={100} value={query} placeholder="Intitulé ou compétence"
      onFocus={e => { e.target.select(); setOpen(true); setActive(0) }}
      onClick={() => setOpen(true)}
      onChange={e => { setOpen(true); setQuery(e.target.value); setActive(0) }}
      onKeyDown={e => {
        if (e.key === 'Escape') { e.preventDefault(); setQuery(role.title); setOpen(false) }
        if (e.key === 'Enter' && open) { e.preventDefault(); if (results[active]) choose(results[active]) }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault()
          setOpen(true)
          setActive(Math.max(0, Math.min(results.length - 1, active + (e.key === 'ArrowDown' ? 1 : -1))))
        }
      }} />
    <ul id="job-list" role="listbox" aria-label="Métiers proposés" hidden={!open}
      className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-xl border bg-white py-1 shadow-xl">
      {!results.length && <li className="p-3 text-ink-soft" role="presentation">Aucun résultat. Essayez un autre intitulé.</li>}
      {results.map((item, index) => <li key={item.slug} id={'choice-' + index} role="option" aria-selected={index === active}
        className="cursor-pointer px-4 py-3 hover:bg-[#EEF4FF] aria-selected:bg-[#EEF4FF]"
        onMouseDown={e => e.preventDefault()} onClick={() => choose(item)}>{item.title}</li>)}
    </ul>
  </div>
}

export default function Generator() {
  const [role, setRole] = useState(roles.find(item => item.slug === 'developpeur-python') ?? roles[0])
  const [options, setOptions] = useState(() => initial(role))
  const [result, setResult] = useState('')
  const [status, setStatus] = useState('')
  const output = useRef<HTMLTextAreaElement>(null)
  const opened = useRef(false)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const match = roles.find(item => item.slug === params.get('metier'))
    if (match) {
      setRole(match)
      const n = Number(params.get('modele'))
      setOptions(initial(match, [1, 2, 3].includes(n) ? n - 1 : 0))
    }
  }, [])

  const update = (patch: Options) => {
    setOptions(prev => ({ ...prev, ...patch }))
    setResult('')
    setStatus('')
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result)
      track('copy', role.slug)
      setStatus('Offre copiée.')
    } catch {
      output.current?.select()
      setStatus('Copie automatique indisponible. Copiez le texte sélectionné.')
    }
  }
  const training = ['Stage', 'Alternance'].includes(options.contract || '')
  const manager = ['directeur-commercial', 'responsable-rh', 'responsable-logistique', 'chef-chantier', 'chef-rayon'].includes(role.slug)
  function select(key: 'level' | 'contract' | 'size', title: string, values: string[]) {
    return <label className={label}>{title}
      <select aria-label={title} className={control} value={options[key]} onChange={e => {
        const value = e.target.value
        update({ [key]: value, ...(key === 'contract' && ['Stage', 'Alternance'].includes(value) ? { level: '' } : {}) })
      }}>
        <option value="">À préciser</option>
        {values.map(text => <option key={text}>{text}</option>)}
      </select>
    </label>
  }

  return <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
    <form className="grid content-start gap-4 sm:grid-cols-2" onFocus={() => {
      if (!opened.current) { track('open', role.slug); opened.current = true }
    }} onSubmit={event => {
      event.preventDefault()
      setResult(offer(role, options))
      track('generate', role.slug)
      requestAnimationFrame(() => { output.current?.focus({ preventScroll: true }); output.current?.scrollIntoView({ block: 'start' }) })
    }}>
      <RolePicker key={role.slug} role={role} onChoose={next => {
        if (next.slug !== role.slug) { setRole(next); update(initial(next)) }
      }} />
      {select('contract', 'Contrat', ['CDI', 'CDD', 'Intérim', ...(manager ? [] : ['Stage', 'Alternance']), 'Freelance'])}
      {select('level', 'Expérience', training ? ['Junior'] : [...(manager ? [] : ['Junior']), 'Confirmé', 'Senior', 'Expert', 'Management'])}
      <label className={label}>Secteur<input aria-label="Secteur" className={control} value={options.sector} maxLength={100} onChange={e => update({ sector: e.target.value })} /></label>
      {select('size', 'Taille de l’entreprise', ['TPE', 'PME', 'ETI', 'Grand groupe', 'Startup'])}
      <label className={label + ' sm:col-span-2'}>Lieu et organisation
        <input aria-label="Lieu et organisation" className={control} value={options.location} maxLength={120} placeholder="Ex. Paris, deux jours à distance" onChange={e => update({ location: e.target.value })} />
      </label>
      <label className={label + ' sm:col-span-2'}>Situation par défaut
        <select aria-label="Situation par défaut" className={control} value={options.variant} onChange={e => update({ variant: Number(e.target.value) })}>
          {role.variants.map((text, i) => <option key={i} value={i}>{i + 1} · {text.split(/[.!?]/)[0]}</option>)}
        </select>
      </label>
      {(['context', 'missions', 'skills'] as const).map((field, i) =>
        <label key={field} className={label + ' sm:col-span-2'}>{['Votre contexte', 'Missions', 'Compétences indispensables'][i]}
          <textarea aria-label={['Votre contexte', 'Missions', 'Compétences indispensables'][i]} className={control} rows={i === 1 ? 4 : 2} value={options[field]} maxLength={800}
            placeholder={i === 0 ? 'Remplace la situation par défaut' : undefined}
            onChange={e => update({ [field]: e.target.value })} />
        </label>
      )}
      <button className={action + ' sm:col-span-2'}>Générer mon offre <ArrowRight size={17} aria-hidden /></button>
    </form>
    <section className="min-w-0 border-t border-[#D6D8DE] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
      <h2 className="text-[28px] tracking-tight">{result ? 'Votre offre à adapter' : 'Aperçu du modèle'}</h2>
      <p className="my-4 text-ink-soft">Exemple fictif. Vérifiez le contenu et complétez les champs entre crochets avant diffusion.</p>
      {result ? <>
        <textarea readOnly ref={output} aria-label="Offre générée" className={control + ' h-[52vh] scroll-mt-28 !p-5 leading-relaxed'} value={result} />
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className={secondary} onClick={copy}><Copy size={16} aria-hidden /> Copier</button>
          <a download={role.slug + '.txt'} href={'data:text/plain;charset=utf-8,' + encodeURIComponent(result)} className={secondary} onClick={() => trackEvent('generator_export', { job_role: role.slug })}><Download size={16} aria-hidden /> Exporter .txt</a>
        </div>
        <p role="status" className="mt-2 text-sm text-azure-deep">{status}</p>
        <h3 className="mt-8 text-xl">Reprendre cette offre dans Seeklon</h3>
        <p className="my-3 text-ink-soft">Copiez votre texte, puis collez-le dans une nouvelle offre après connexion. Aucun transfert automatique.</p>
        <div className="flex flex-wrap items-center gap-4">
          <SignupLink target="_blank" rel="noopener noreferrer" placement="generator" onClick={() => track('resume', role.slug)} className={action}>Créer un compte</SignupLink>
          <LoginLink target="_blank" rel="noopener noreferrer" placement="generator" onClick={() => track('resume', role.slug)} className="text-azure-deep underline">Se connecter</LoginLink>
        </div>
      </> : <div className="whitespace-pre-line rounded-xl border border-[#D6D8DE] bg-white p-5 leading-relaxed">{offer(role, options)}</div>}
      <p className="mt-6 text-sm text-ink-soft">Rédaction locale, sans sauvegarde. Exportez votre texte avant de modifier les champs ou de quitter la page.</p>
      <Link href={'/metiers/' + role.slug} className="mt-3 inline-block text-azure-deep underline">Consulter la fiche et ses sources</Link>
    </section>
  </div>
}
