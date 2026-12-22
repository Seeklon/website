import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'

export const metadata = metadataFor('fiches-de-poste')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="fiches-de-poste" locale={params.locale} />
}
