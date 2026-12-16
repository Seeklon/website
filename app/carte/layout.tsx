import Document from '../Document'
export { metadata } from '../Document'

export default function CardLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="fr">{children}</Document>
}
