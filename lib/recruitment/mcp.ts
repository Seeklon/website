import {McpServer,createMcpHandler} from '@modelcontextprotocol/server'
import {z} from 'zod'
import {getAllPosts} from '../blog'
import {SITE_URL} from '../site'
import {roles,search,requirements,emails,guide,offer,responsibility,normalize,rank,indexTerms,edition,type Role} from './catalog'
import {directory,romeSource} from './directory'
import {tools} from './tools'

const text=z.string(), list=z.array(text)
const source=z.strictObject({name:text,url:z.url(),license:text,consulted:text,updated:text,scope:text,usage:text,confidence:text})
export const profile=z.strictObject({
 version:z.literal(1),id:text,updated:text,slug:text,title:text,aliases:list,sector:text,mission:text,secondary:text,
 skills:list.min(2),tools:list,optional:text,behavior:text,conditions:text,question:text,evidence:text,related:text,variants:list.length(3),
 rome:text.optional(),esco:text.optional(),description:text.optional(),training:text.optional(),evolution:text.optional(),salary:text.optional(),sources:z.array(source)
})
const official=z.strictObject({rome:text,title:text,description:text,skills:list,aliases:list})
const entry=z.strictObject({role:text,title:text,templates:z.boolean()})
const refs=z.array(source)
const input=(max=100)=>z.string().trim().min(1).max(max).regex(/^[^\x00-\x1f<>]+$/)
const role=input().describe('Slug éditorial issu de search_job_roles, par exemple serveur. Code ROME accepté seulement pour get_job_role.')
const query=input(240).describe('Quelques mots-clés, sans coordonnées ni données de candidat.')
const level=z.enum(['Junior','Confirmé','Senior','Expert','Management'])
const scenario=z.int().min(1).max(3).optional()
const directoryIndex=directory.map(value=>({value,score:indexTerms([value.rome,value.title,...value.aliases])}))
// Liens ouverts depuis un assistant : ces étiquettes les distinguent dans la mesure d’audience.
const visit=(path:string)=>SITE_URL+path+'?utm_source=seeklon_mcp&utm_medium=ai-assistant'
const internal=(path:string)=>({name:'Seeklon',url:visit(path),license:'Contenu éditorial Seeklon',consulted:edition,updated:edition,scope:'France',usage:'Exemples originaux à adapter',confidence:'Suggestions éditoriales sans valeur réglementaire'})
const sources=(r:Role)=>[internal('/metiers/'+r.slug),...r.sources]
class Missing extends Error {}
function find(slug:string){
 const key=normalize(slug)
 const r=roles.find(r=>[r.slug,r.title,...r.aliases].some(s=>normalize(s)===key))
 if(!r)throw new Missing('Métier sans modèle ou ambigu. Utilisez search_job_roles et choisissez un identifiant avec templates=true.')
 return r
}
let posts:ReturnType<typeof getAllPosts>|undefined
function server(){
 const mcp=new McpServer({name:'seeklon-recruitment',version:'1.0.0',websiteUrl:SITE_URL+'/mcp'})
 function add<I extends z.ZodRawShape,O extends z.ZodRawShape>(name:keyof typeof tools,shape:I,result:O,run:(i:z.output<z.ZodObject<I>>)=>z.input<z.ZodObject<O>>){
 const [description,example]=tools[name]
 const inputSchema=z.strictObject(shape), outputSchema=z.strictObject(result)
 mcp.registerTool(name,{description:description+' Exemple '+JSON.stringify(example),inputSchema,outputSchema,annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}},async args=>{
 try{
 const structuredContent=outputSchema.parse(run(inputSchema.parse(args)))
 return {structuredContent,content:[{type:'text' as const,text:JSON.stringify(structuredContent)}]}
 }catch(e){return {isError:true,content:[{type:'text' as const,text:e instanceof Missing?e.message:'Paramètres ou résultat invalides. Vérifiez le schéma.'}]}}
 })
 }
 add('search_job_roles',{query},{matches:z.array(entry),sources:refs},({query})=>{
 const results=search(query).slice(0,5).map(r=>({role:r.slug,title:r.title,templates:true}))
 const extra=rank(directoryIndex,query,5).map(r=>({role:r.rome,title:r.title,templates:false}))
 return {matches:[...results,...extra],sources:[internal('/metiers'),romeSource]}
 })
 add('get_job_role',{role},{editorial:profile.optional(),reference:official.optional(),sources:refs},({role})=>{
 const reference=directory.find(d=>d.rome===role.toUpperCase())
 if(reference)return {reference,sources:[romeSource]}
 const r=find(role)
 return {editorial:r,sources:sources(r)}
 })
 const draft={example:z.literal(true),draft:text,sources:refs}
 add('generate_job_description',{role,scenario,level:level.optional(),contract:z.enum(['Stage','Alternance','CDI','CDD','Intérim','Freelance']).optional(),sector:input().optional(),size:input(50).optional(),location:input().optional(),context:input(500).optional()},draft,({role,scenario=1,...opts})=>{
 const r=find(role)
 const trainee=['Stage','Alternance'].includes(opts.contract||'')
 if((trainee&&opts.level&&opts.level!=='Junior')||(/^(directeur|responsable|chef-)/.test(r.slug)&&(trainee||opts.level==='Junior'))) throw new Missing('Vérifiez la compatibilité du niveau, du contrat et des responsabilités.')
 return {example:true as const,draft:offer(r,{...opts,variant:scenario-1}),sources:sources(r)}
 })
 add('get_job_description_template',{role,scenario},draft,({role,scenario=1})=>{
 const r=find(role)
 return {example:true as const,draft:offer(r,{variant:scenario-1}),sources:sources(r)}
 })
 add('get_job_skills',{role,level:level.optional()},{core:list,bonus:text,observable:text,autonomy:text,sources:refs},({role,level})=>{
 const r=find(role)
 return {core:r.skills,bonus:r.optional,observable:r.behavior,autonomy:responsibility(level),sources:sources(r)}
 })
 add('get_salary_benchmark',{role},{available:z.boolean(),benchmark:text,sources:refs},({role})=>{
 const r=find(role)
 return {available:!!r.salary,benchmark:r.salary||'Aucune donnée salariale fiable pour ce poste dans cette édition.',sources:sources(r)}
 })
 add('generate_interview_guide',{role,format:z.enum(['expérience','cas']).optional()},{guide:text,sources:refs},({role,format})=>{
 const r=find(role)
 return {guide:guide(r,format==='cas'?1:0),sources:sources(r)}
 })
 add('generate_recruitment_email',{situation:z.enum(emails.map(e=>e.slug) as [string,...string[]]).describe('Situation RH, par exemple invitation, report, refus-entretien, reception, bienvenue.'),role:role.optional()},{email:text,sources:refs},({role,situation})=>{
 const title=role?find(role).title:'[poste]'
 return {email:emails.find(e=>e.slug===situation)!.body.replace('[poste]',title),sources:[internal('/modeles-emails-recrutement')]}
 })
 add('generate_screening_criteria',{role},{criteria:z.array(z.strictObject({skill:text,check:text})),validation:text,sources:refs},({role})=>{
 const r=find(role)
 return {criteria:r.skills.map((skill,i)=>({skill,check:[r.question+' '+r.evidence,'Faire décrire les contrôles réalisés pour '+r.secondary+'.','Demander un exemple vérifiable pour '+r.mission+'.'][i]||r.question})),validation:'À valider par le recruteur. Pour chaque critère, noter les faits observés, à préciser ou non observés. Ne pas déduire une absence de compétence d’une information manquante.',sources:sources(r)}
 })
 add('get_recruitment_resources',{query},{resources:z.array(z.strictObject({title:text,url:z.url(),date:text})),sources:refs},({query})=>{
 posts??=getAllPosts('fr').filter(p=>!p.draft&&(p.publishDate??p.date)<=edition)
 const index=posts.map(p=>({value:{title:p.title,url:visit('/blog/'+p.slug),date:p.updatedDate??p.publishDate??p.date},score:indexTerms([p.title,p.category,p.excerpt])}))
 return {resources:rank(index,query,6),sources:[internal('/blog')]}
 })
 add('compare_job_roles',{roles:z.array(role).min(2).max(4),levels:z.array(level).min(2).max(4).optional()},{comparison:z.array(z.strictObject({title:text,mission:text,skills:list,autonomy:text})),sources:refs},({roles:ids,levels})=>{
 if(levels&&levels.length!==ids.length)throw new Missing('Indiquez un niveau par métier.')
 const rows=ids.map(find)
 return {comparison:rows.map((r,i)=>({title:r.title,mission:r.mission,skills:r.skills,autonomy:responsibility(levels?.[i])})),sources:rows.flatMap(sources)}
 })
 add('get_job_requirements',{role},{required:list,optional:list,learn:list,clarify:list,sources:refs},({role})=>{
 const r=find(role)
 return {...requirements(r),sources:sources(r)}
 })
 return mcp
}
export const handler=createMcpHandler(server,{responseMode:'json',maxRequestBodySize:16384,maxSubscriptions:0})
