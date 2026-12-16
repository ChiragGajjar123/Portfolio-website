import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import InteractiveSectionContent from '../interactive-section-content'
import { AboutContent, ExperienceContent } from '../section-content'
import StructuredData from '../structured-data'
import { siteUrl, ogImage } from '../site-config'
import styles from './page.module.scss'

const sectionSlugs = ['about', 'skills', 'projects', 'experience', 'contact'] as const
type SectionSlug = (typeof sectionSlugs)[number]
type SectionContent = { title: string; eyebrow: string; intro: string; sections: [string, string][] }

const content: Record<SectionSlug, SectionContent> = {
  about: { title: 'About Chirag Gajjar', eyebrow: 'Career Evolution & Background', intro: '7+ years crafting scalable web applications with Angular, React, Vue, and CSS, from UI/UX design and high-converting e-commerce to enterprise CRM architectures and Node.js backend services.', sections: [['Executive Summary', 'A dedicated Software Engineer delivering enterprise-grade web applications. My journey spans UI/UX prototyping at Infibeam Avenues, e-commerce at Lucent Innovation, and SaaS workflows at Salesmate CRM at 1center using Angular, React, Vue, CSS, and Node.js.'], ['Engineering Philosophy', 'Build accessible, maintainable interfaces and resilient services. Use thoughtful architecture, clear communication, and modern AI tooling to improve delivery quality and speed.'], ['Location', 'Gandhinagar, Gujarat, India · 7+ years experience']] },
  skills: { title: 'Skills & Architecture Matrix', eyebrow: 'Technical Competencies', intro: 'Angular, React, Vue 3, Next.js, and CSS lead a complete matrix of skills, languages, frameworks, protocols, and cloud tools backed by 7+ years of commercial production experience.', sections: [['Frontend & Frameworks', 'HTML, CSS, SCSS, Bootstrap, Tailwind CSS, JavaScript, TypeScript, Angular, React, Vue 3, and Next.js.'], ['Backend & Protocols', 'Node.js, Express 5, Docker, WebSockets, REST APIs, multi-core cluster scaling.'], ['Cloud & DevOps', 'AWS EC2, RDS, Lambda, SES, API Gateway, CloudFormation SAM, Amplify, GitHub Actions, Vercel, Netlify, Render.'], ['Databases & Caching', 'MongoDB Atlas, PostgreSQL, Redis, Supabase, Neon Postgres.'], ['AI Tooling Acceleration', 'Cursor, Augment, ChatGPT, CLI and APIs across daily engineering workflows.'], ['E-Commerce Platforms', 'Shopify theme development with Liquid, HTML5, SCSS, JavaScript, SEO, and BigCommerce storefronts.']] },
  projects: { title: 'Featured Projects & Architecture', eyebrow: 'Production Portfolios', intro: 'High-performance distributed web applications built with Angular, React, Vue, and CSS, alongside enterprise SaaS platforms and digital storefronts.', sections: [['CM Expense Tracker — Financial Analytics', 'React, TypeScript, Zustand, Recharts, and Node Express cluster. Real-time budget tracking with category analytics, Redis rate limiting, and email alerts.'], ['Salesmate CRM Product', 'Enterprise sales automation and customer lifecycle management. Built responsive UI modules, complex dashboards, reporting features, and lazy loading.'], ['Cook & Boardman E-Commerce Storefront', 'BigCommerce enterprise storefront supporting digital transformation with intuitive navigation and responsive mobile architecture.'], ['Subliblanks — Custom Shopify Storefront', 'Shopify, Liquid, HTML5, SCSS, JavaScript. Custom responsive Shopify theme with dynamic product catalogs, promotional banners, and conversion optimization.'], ['Project links', 'Expense Tracker: https://expense-tracker-app-react-node-expr.vercel.app · Salesmate: https://www.salesmate.io · Cook & Boardman: https://www.cookandboardman.com · Subliblanks: https://subliblanks.com']] },
  experience: { title: 'Professional Experience', eyebrow: 'Career Milestones', intro: '7+ years of continuous commercial engineering delivery with Angular, React, Vue, and CSS across enterprise SaaS products, e-commerce storefronts, and cross-functional teams.', sections: [['1center — Salesmate CRM', 'Developed enterprise sales automation and customer lifecycle management software. Delivered responsive UI modules, dashboards, reporting features, lazy loading, and change detection improvements.'], ['Lucent Innovation', 'Built high-speed e-commerce experiences and responsive storefronts, with a focus on quality user experience and conversion.'], ['Infibeam Avenues', 'Contributed to UI/UX prototyping and web product development, building a strong foundation in frontend engineering.'], ['Technology', 'Angular, React, Vue, JavaScript, TypeScript, CSS, Node.js, AWS, MongoDB, PostgreSQL, Redis']] },
  contact: { title: 'Get in Touch', eyebrow: 'Direct Communication', intro: 'Interested in connecting with a Software Engineer experienced in Angular, React, Vue, and CSS, or exploring engineering opportunities? Send a direct message below.', sections: [] }
}

const sectionSeo: Record<SectionSlug, { description: string; keywords: string[] }> = {
  about: {
    description: 'Meet Chirag Gajjar, a software engineer in Gujarat with 7+ years of experience across SaaS, e-commerce, frontend engineering, and cloud systems.',
    keywords: ['about Chirag Gajjar', 'software engineer Gujarat', 'software engineer experience', 'frontend engineer', 'SaaS engineer']
  },
  skills: {
    description: 'Explore Chirag Gajjar’s engineering skills across Angular, React, Next.js, Vue, TypeScript, Node.js, AWS, databases, and DevOps.',
    keywords: ['software engineer skills', 'Angular', 'React', 'Next.js', 'Vue', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL']
  },
  projects: {
    description: 'Explore production software projects by Chirag Gajjar, including React and Node.js applications, CRM platforms, and e-commerce storefronts.',
    keywords: ['software engineering projects', 'React projects', 'Node.js microservices', 'CRM development', 'e-commerce development']
  },
  experience: {
    description: 'Review Chirag Gajjar’s 7+ years of software engineering experience in enterprise SaaS, Salesmate CRM, e-commerce, and web application development.',
    keywords: ['software engineer experience', 'Salesmate CRM developer', 'Angular developer experience', 'e-commerce developer', 'Gujarat software engineer']
  },
  contact: {
    description: 'Contact Chirag Gajjar about software engineering opportunities, frontend and full-stack development, SaaS products, or Node.js services.',
    keywords: ['contact software engineer', 'hire software engineer', 'Chirag Gajjar contact', 'software engineering opportunities']
  }
}

function isSectionSlug(section: string): section is SectionSlug {
  return sectionSlugs.some(slug => slug === section)
}

export function generateStaticParams() {
  return sectionSlugs.map(section => ({ section }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  if (!isSectionSlug(section)) return { title: 'Page Not Found', robots: { index: false, follow: true } }
  const page = content[section]
  const seo = sectionSeo[section]
  const pageUrl = `${siteUrl}/${section}`
  const title = `${page.title} | Chirag Gajjar`
  return {
    title: page.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `/${section}` },
    openGraph: {
      type: 'website', locale: 'en_IN', siteName: 'Chirag Gajjar — Software Engineer',
      url: pageUrl, title, description: seo.description,
      images: ogImage
    },
    twitter: {
      card: 'summary_large_image', title, description: seo.description,
      images: ogImage
    }
  }
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section } = await params
  if (!isSectionSlug(section)) notFound()
  const page = content[section]
  const seo = sectionSeo[section]
  const pageUrl = `${siteUrl}/${section}`
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: page.title, item: pageUrl }
        ]
      },
      {
        '@type': section === 'contact' ? 'ContactPage' : section === 'about' ? 'AboutPage' : section === 'projects' || section === 'skills' ? 'CollectionPage' : 'WebPage',
        name: page.title,
        description: seo.description,
        url: pageUrl,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${siteUrl}/#website` }
      }
    ]
  }
  return <><StructuredData data={structuredData}/><div className="pt-5"><div className="container"><div className={`text-center mb-5 mx-auto col-lg-8 ${section === 'skills' ? styles['cg-section-skills-intro'] : ''} ${section === 'experience' ? styles['cg-section-experience-intro'] : ''}`}><span className={`badge rounded-pill px-3 py-1 mb-3 fw-medium bg-primary-subtle text-primary-emphasis border border-primary-subtle text-uppercase ${section === 'experience' ? styles['cg-section-experience-eyebrow'] : ''} ${section === 'contact' ? styles['cg-section-contact-eyebrow'] : ''}`}>{page.eyebrow}</span><h1 className="fw-bold mb-3">{page.title}</h1><p className="text-body-secondary small lh-base">{page.intro}</p></div>{section === 'contact' || section === 'projects' || section === 'skills' ? <Suspense fallback={null}><InteractiveSectionContent section={section}/></Suspense> : section === 'about' ? <AboutContent/> : <ExperienceContent/>}</div></div></>
}
