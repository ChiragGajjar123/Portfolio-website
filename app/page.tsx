import type { Metadata } from 'next'
import StructuredData from './structured-data'
import { siteUrl, ogImage, ogImageAlt } from './site-config'
import HomeContent from './home-content'

export const metadata: Metadata = {
  title: 'Software Engineer Portfolio — Angular, React, Vue & Node.js',
  description: 'Explore Chirag Gajjar’s software engineering portfolio: 7+ years building web applications, enterprise SaaS interfaces, Node.js services, and cloud platforms.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Software Engineer Portfolio — Angular, React, Vue & Node.js',
    description: '7+ years delivering scalable web platforms, Node.js microservices, and modern interfaces.',
    url: siteUrl,
    type: 'website',
    siteName: 'Chirag Gajjar — Software Engineer',
    locale: 'en_IN',
    images: ogImage
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software Engineer Portfolio — Angular, React, Vue & Node.js',
    description: '7+ years building scalable web applications, Node.js services, and cloud platforms.',
    images: [{ url: '/opengraph-image', alt: ogImageAlt }]
  }
}

const profileStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${siteUrl}/#profile`,
  url: siteUrl,
  name: 'Chirag Gajjar | Software Engineer',
  mainEntity: { '@id': `${siteUrl}/#person` }
}

export default function Home() {
  return <><StructuredData data={profileStructuredData}/><HomeContent/></>
}
