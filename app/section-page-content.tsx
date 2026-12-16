'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import InteractiveSectionContent from './interactive-section-content'
import styles from './[section]/page.module.scss'

type SectionSlug = 'about' | 'skills' | 'projects' | 'experience' | 'contact'
type SectionPage = { title: string; eyebrow: string; intro: string }

const AboutContent = dynamic(
  () => import('./section-content').then(module => module.AboutContent),
  { loading: () => null }
)
const ExperienceContent = dynamic(
  () => import('./section-content').then(module => module.ExperienceContent),
  { loading: () => null }
)

export default function SectionPageContent({
  section,
  page,
}: {
  section: SectionSlug
  page: SectionPage
}) {
  return (
    <div className="pt-5">
      <div className="container">
        <div className={`text-center mb-5 mx-auto col-lg-8 ${section === 'skills' ? styles['cg-section-skills-intro'] : ''} ${section === 'experience' ? styles['cg-section-experience-intro'] : ''}`}>
          <span className={`badge rounded-pill px-3 py-1 mb-3 fw-medium bg-primary-subtle text-primary-emphasis border border-primary-subtle text-uppercase ${section === 'experience' ? styles['cg-section-experience-eyebrow'] : ''} ${section === 'contact' ? styles['cg-section-contact-eyebrow'] : ''}`}>
            {page.eyebrow}
          </span>
          <h1 className="fw-bold mb-3">{page.title}</h1>
          <p className="text-body-secondary small lh-base">{page.intro}</p>
        </div>
        {section === 'contact' || section === 'projects' || section === 'skills' ? (
          <Suspense fallback={null}>
            <InteractiveSectionContent section={section}/>
          </Suspense>
        ) : section === 'about' ? (
          <AboutContent/>
        ) : (
          <ExperienceContent/>
        )}
      </div>
    </div>
  )
}
