'use client'

import type { ComponentPropsWithoutRef } from 'react'
import { APP_SIGNUP_URL } from '@/lib/app-links'
import AppLink from './AppLink'

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { placement: string }

export default function SignupLink({ placement, ...props }: Props) {
  return <AppLink {...props} href={APP_SIGNUP_URL} event="signup_click" placement={placement} />
}
