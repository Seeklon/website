import { ResourcePage, metadataFor } from '@/components/recruitment/ResourcePage'
import Generator from '@/components/recruitment/Generator'

export const metadata = metadataFor('outils-recrutement')

export default function Page({ params }: { params: { locale: string } }) {
  return <ResourcePage section="outils-recrutement" locale={params.locale}><Generator /></ResourcePage>
}
