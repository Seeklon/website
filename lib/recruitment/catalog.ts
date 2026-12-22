import {editorial, type Editorial} from './editorial'
import {references} from './sources'
export {emails} from './emails'

export const edition = '2026-12-21'
export type Role = Editorial & ReturnType<typeof references> & {version:1,id:string,updated:string}
export const roles:Role[] = editorial.map(item=>({...item,...references(item.slug),version:1,id:'seeklon:'+item.slug,updated:edition}))
export type Options={contract?:string,level?:string,sector?:string,location?:string,size?:string,missions?:string,skills?:string,context?:string,variant?:number}

export const normalize=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const stop=new Set('pour une des avec les dans qui par sur aux sans offre emploi cherche poste senior junior confirme expert cdi cdd alternance stage recrutement entreprise pme recruter recherche recrute'.split(' '))
export function indexTerms(fields:string[]){
 const labels=fields.map(normalize)
 const terms=new Set(labels.join(' ').split(' '))
 return (q:string,words:string[])=>{
 if(labels.includes(q)) return 200
 const hits=words.filter(w=>terms.has(w)).length
 const phrase=labels.some(s=>s.length>=4&&(' '+q+' ').includes(' '+s+' '))
 return hits*10+(phrase?15:0)+(words.length===1&&q.length>=3&&labels.some(s=>s.split(' ').some(t=>t.startsWith(q)))?4:0)
 }
}
export function rank<T>(items:{value:T,score:ReturnType<typeof indexTerms>}[],query:string,limit=10){
 const q=normalize(query)
 const words=q.split(' ').filter(w=>w.length>1&&!stop.has(w))
 if(!words.length)return []
 return items.map(({value,score})=>({value,n:score(q,words)})).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,limit).map(x=>x.value)
}
const index=roles.map(value=>{
 const name=indexTerms([value.slug,value.title,...value.aliases])
 const skills=indexTerms([...value.skills,...value.tools,value.mission])
 return {value,score:(q:string,w:string[])=>name(q,w)*5+skills(q,w)}
})
export const search=(q:string)=>rank(index,q)
const cap=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1)
export function requirements(r:Role){
 return {required:r.skills,optional:[r.optional],learn:r.tools.map(tool=>'Prise en main dans votre environnement • '+tool),clarify:['Périmètre de décision et encadrement',r.conditions,'Diplômes, autorisations et habilitations applicables à vérifier avant diffusion','Fourchette et éléments variables']}
}
export function responsibility(level=''){
 if(/stage|altern|junior|début/i.test(level))return 'Avec votre référent, vous préparez les interventions et faites valider les décisions sensibles.'
 if(/management|manager|direction/i.test(level))return 'Vous répartissez les priorités, arbitrez les écarts et accompagnez la progression de l’équipe.'
 if(/senior|expert/i.test(level))return 'Vous traitez les cas complexes, documentez vos arbitrages et accompagnez vos collègues sur ces situations.'
 return 'Vous organisez votre activité dans le périmètre convenu et signalez les écarts à [interlocuteur].'
}
export function offer(r:Role,o:Options={}){
 const training=/stage|altern/i.test(o.contract||'')
 const freelance=/freelance/i.test(o.contract||'')
 const missions=(o.missions?.trim()||[r.mission,r.secondary].join('\n')).split('\n').filter(Boolean).map(s=>'• '+cap(s.trim())).join('\n')
 return [
 [r.title+' (F/H)',o.level,o.contract||'[contrat]',o.location||'[lieu]'].filter(Boolean).join(' — '),
 '[Entreprise] • '+(o.sector||r.sector)+' • '+(o.size||'[effectif]')+'\n[Présentez votre activité, vos clients et l’équipe en deux phrases.]',
 o.context?.trim()||r.variants[o.variant??0],
 (training?'Vos missions sous supervision':'Vos missions')+'\n'+missions+'\n'+responsibility(training?'alternance':o.level),
 (training?'Bases à mobiliser et à approfondir':'Compétences recherchées')+'\n'+cap(o.skills?.trim()||r.skills.join(', '))+'\nExemple de comportement attendu • '+r.behavior+'.\nUn atout supplémentaire • '+r.optional+'.',
 'Cadre de travail\n'+cap(r.conditions)+' • [horaires, organisation et date de début]'+
 (freelance?'\n[Livrables, durée, budget et modalités de facturation]':training?'\n[Durée, rythme, tutorat, gratification ou rémunération applicable et avantages confirmés]':'\n[Rémunération brute, période, part variable éventuelle et avantages confirmés]'),
 'Pour candidater, envoyez [pièces utiles] à [contact ou lien].\n[Précisez les étapes, les interlocuteurs et le délai de réponse.]'
 ].join('\n\n')
}
export function guide(r:Role,variant=0){
 return (variant===1?
 'Étude de cas • '+r.title+'\n'+r.variants[1]+'\nQuelle serait votre première décision pour '+r.mission+' ? Quelles données vous manquent ?\nRelance • Une contrainte change ('+r.conditions+'). Que revoyez-vous et qui prévenez-vous ?':
 'Retour d’expérience • '+r.title+'\n'+r.question+'\nRelance • Dans cet exemple, comment avez-vous pu '+r.secondary+' ? Quelle trace permettrait de vérifier le résultat ?')+
 '\nPoints à écouter • '+(variant===1?'Vérifier la chronologie, les risques identifiés et les raisons de chaque décision.':r.evidence)+'\nComportement à observer • '+r.behavior+'.\nPour chaque compétence ('+r.skills.join(', ')+'), consignez un fait ou « non observé ». Posez les mêmes questions et laissez du temps pour les questions sur le poste.'
}
