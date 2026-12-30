import type { ComponentProps } from 'react'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { resourceHref, type ResourceKey } from '@/lib/resources'

type Props = Pick<ComponentProps<'a'>, 'className' | 'onClick' | 'aria-current' | 'children'> & { resource: ResourceKey }

// These pages only exist in French, without a locale prefix. From the English site, a
// localized link would lead to a 404 under /en: a plain link loads the French document.
export default function ResourceLink({ resource, ...props }: Props) {
  const href = resourceHref(resource)
  if (useLocale() === 'fr') return <Link {...props} href={href} />
  return <a {...props} href={href} data-native-navigation />
}
