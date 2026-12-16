import type { Metadata } from 'next'
import NotFoundContent from './not-found-content'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you requested could not be found. Return to Chirag Gajjar’s software engineering portfolio.',
  robots: { index: false, follow: true }
}

export default function NotFound() {
  return <NotFoundContent />
}
