import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'

export const metadata = metadataFor('modeles-emails-recrutement')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="modeles-emails-recrutement" locale={params.locale} />
}
