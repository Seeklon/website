import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'

export const metadata = metadataFor('salaires')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="salaires" locale={params.locale} />
}
