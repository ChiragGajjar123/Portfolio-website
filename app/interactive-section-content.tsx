'use client'

import { useSearchParams } from 'next/navigation'
import ContactForm from './contact-form'
import { ProjectsMatrix } from './projects-matrix'
import { SkillsMatrix } from './skills-matrix'

export default function InteractiveSectionContent({
  section,
}: {
  section: string
}) {
  const searchParams = useSearchParams()
  if (section === 'contact') return <ContactForm />
  if (section === 'projects') {
    const category = searchParams.get('category') ?? undefined
    const search = searchParams.get('search') ?? undefined
    return <ProjectsMatrix searchParams={{ category, search }} />
  }
  if (section === 'skills') {
    const category = searchParams.get('category') ?? undefined
    return <SkillsMatrix searchParams={{ category }} />
  }
  return null
}
