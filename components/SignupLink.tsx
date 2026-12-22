'use client'

import { useEffect, useState, type ComponentPropsWithoutRef } from 'react'
import { useLocale } from 'next-intl'
import { arrivalCampaign, type Campaign } from '@/lib/analytics'
import { getSignupHref } from '@/lib/app-links'
import AppLink from './AppLink'

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { placement: string }

// Sign-up link to the app: carries the UTM parameters and reports `signup_click`.
export default function SignupLink({ placement, ...props }: Props) {
  const locale = useLocale()
  // Read after hydration: the prerendered page is the same for every visitor.
  const [campaign, setCampaign] = useState<Campaign | null>(null)
  useEffect(() => setCampaign(arrivalCampaign()), [])
  return <AppLink {...props} href={getSignupHref(placement, locale, campaign)} event="signup_click" placement={placement} />
}
