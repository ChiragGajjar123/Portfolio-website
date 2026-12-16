'use server'

import { headers } from 'next/headers'
import { getClientIp, submitContact, type ContactPayload } from '../lib/contact'

export type ContactFormState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function submitContactAction(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const payload: ContactPayload = Object.fromEntries(formData.entries())
  const result = await submitContact(payload, getClientIp(await headers()))
  return { status: result.status, message: result.message }
}
