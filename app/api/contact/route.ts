import { NextResponse } from 'next/server'
import { getClientIp, submitContact, type ContactPayload } from '../../lib/contact'
import { siteUrl } from '../../site-config'

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(siteUrl).origin) {
    return NextResponse.json({ success: false, message: 'Forbidden origin' }, { status: 403 })
  }

  const contentLength = Number(request.headers.get('content-length'))
  if (Number.isFinite(contentLength) && contentLength > 32_000) {
    return NextResponse.json({ success: false, message: 'Message payload is too large' }, { status: 413 })
  }

  const raw = await request.text().catch(() => '')
  if (new TextEncoder().encode(raw).byteLength > 32_000) {
    return NextResponse.json({ success: false, message: 'Message payload is too large' }, { status: 413 })
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request body' }, { status: 400 })
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return NextResponse.json({ success: false, message: 'Invalid request body' }, { status: 400 })
  }
  const payload = parsed as ContactPayload

  const result = await submitContact(payload, getClientIp(request.headers))
  return NextResponse.json(
    { success: result.status === 'success', message: result.message },
    { status: result.httpStatus ?? 200 }
  )
}
