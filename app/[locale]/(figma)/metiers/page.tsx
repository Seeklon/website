import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'

export const metadata = metadataFor('metiers')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="metiers" locale={params.locale} />
}
