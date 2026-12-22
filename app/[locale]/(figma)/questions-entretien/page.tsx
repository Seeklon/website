import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'

export const metadata = metadataFor('questions-entretien')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="questions-entretien" locale={params.locale} />
}
