import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'

export const metadata = metadataFor('modeles-offres-emploi')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="modeles-offres-emploi" locale={params.locale} />
}
