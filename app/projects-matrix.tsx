'use client'

import { useEffect, useRef, useState } from 'react'
import { projectLinks, type ProjectId } from './project-links'
import styles from './projects-matrix.module.scss'

type ProjectRow = {
  id: ProjectId
  title: string
  category: string
  categoryTag: string
  categoryTone: 'warning' | 'primary' | 'danger' | 'success'
  type: string
  live: string
  repos: readonly { label: string; url: string }[]
  stack: string
  overview: string
  achievements: string[]
  tags: string[]
}

const projectRows = [
  { id:'expense', title:'CM Expense Tracker — Financial Management Platform', category:'systems', categoryTag:'React 19 + Express 5', categoryTone:'warning', type:'Multi-Core Cluster', ...projectLinks.expense, stack:'React 19 • TypeScript • Vite 8 • Zustand • Recharts • Node.js Express 5 • Redis • MongoDB', overview:'Financial analytics application featuring interactive expenditure breakdown charts, multi-core Express 5 process scaling, Redis rate limiting, and HTTP-only JWT authentication.', achievements:['Developed a modern React 19 SPA using TypeScript, Vite 8, Zustand, Recharts, and Tailwind CSS v4.','Built interactive financial management workflows with real-time budget tracking and category-wise expenditure charts.','Engineered a high-performance RESTful API using Node.js (Express 5) with Cluster mode multi-core process scaling.','Implemented secure authentication using JWT (HTTP-only cookies), bcrypt.js, Redis-backed rate limiting, and Resend API.','Integrated MongoDB (via Mongoose) with optimized connection pooling, payload compression, and Redis caching.','Configured automated serverless deployment on Vercel with environment-aware runtime detection.'], tags:['React 19','Vite 8','TypeScript','Zustand','Recharts','Express 5','Cluster Mode','Redis','MongoDB','Mongoose','Resend API','Vercel']},
  { id:'salesmate', title:'Salesmate CRM — Enterprise Sales Automation SaaS', category:'saas', categoryTag:'Enterprise CRM', categoryTone:'primary', type:'Global SaaS', ...projectLinks.salesmate, stack:'Angular • JavaScript • SCSS • Enterprise Workflows • Reporting Dashboards', overview:'SaaS-based sales automation and CRM product used by global businesses. Contributed 4+ years as UI Developer improving core modules, dashboards, change detection, and responsive components.', achievements:['Contributed to the development of Salesmate CRM, a SaaS-based product used by global businesses for sales automation.','Built and optimized Angular-based UI components, improving responsiveness and user experience across web modules.','Worked on CRM workflows, dashboards, and reporting features, ensuring seamless integration with backend APIs.','Improved performance by implementing lazy loading, change detection strategies, and reusable components.','Conducted regular UI/UX reviews to enhance usability and accessibility across international client teams.'], tags:['Angular','JavaScript','SCSS','Enterprise SaaS','Lazy Loading','Change Detection','CRM Dashboards','UI/UX Optimization']},
  { id:'cook-boardman', title:'Cook & Boardman — Enterprise E-Commerce Storefront', category:'ecommerce', categoryTag:'BigCommerce', categoryTone:'danger', type:'Commercial Storefront', ...projectLinks['cook-boardman'], stack:'BigCommerce • HTML5 • CSS3 • JavaScript • Responsive Architecture', overview:'Designed and built the Cook & Boardman e-commerce storefront on BigCommerce, delivering a modernized, user-centric interface supporting enterprise digital transformation goals.', achievements:['Storefront Development & UI/UX: Designed and built the e-commerce storefront using HTML5, CSS3, and JavaScript.','Responsive Architecture: Created fully responsive layouts for seamless navigation across desktop and mobile devices.','Navigation & Customer Experience: Streamlined site structure and user flows to enhance usability and drive engagement.'], tags:['BigCommerce','HTML5','CSS3','JavaScript','Responsive Design','E-Commerce UX']},
  { id:'subliblanks', title:'Subliblanks — Custom Shopify Storefront & Theme', category:'ecommerce', categoryTag:'Shopify Liquid', categoryTone:'success', type:'Custom Theme', ...projectLinks.subliblanks, stack:'Shopify • Liquid • JavaScript • HTML5 • SCSS • Conversion SEO', overview:'Custom Shopify storefront development with tailored product catalogs, promotional banner systems, performance tuning, and cross-device responsiveness.', achievements:['Custom Theme Development: Built and customized responsive Shopify themes using Liquid, JavaScript, HTML5, and SCSS.','Catalog & Navigation UI: Designed dynamic product catalogs, promotional banners, and intuitive navigation.','Performance & Responsiveness: Ensured cross-device compatibility and optimized site speed for faster page loads.','Brand Alignment: Partnered with stakeholders to integrate UI/UX design with business and marketing strategies.'], tags:['Shopify','Liquid','HTML5','SCSS','JavaScript','Product Catalogs','Conversion Optimization']}
] satisfies ProjectRow[]

const projectCategories = [
  ['all','All Projects (4)'],
  ['systems','Full-Stack & Systems'],
  ['saas','Enterprise SaaS'],
  ['ecommerce','E-Commerce']
] as const

export function ProjectsMatrix() {
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [isReady, setIsReady] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)
  const safeCategory = projectCategories.some(([id]) => id === category) ? category : 'all'

  useEffect(() => {
    const syncFiltersFromUrl = () => {
      const params = new URLSearchParams(window.location.search)
      setCategory(params.get('category') ?? 'all')
      setSearch(params.get('search') ?? '')
      setIsReady(true)
    }

    syncFiltersFromUrl()
    window.addEventListener('popstate', syncFiltersFromUrl)
    return () => window.removeEventListener('popstate', syncFiltersFromUrl)
  }, [])

  useEffect(() => {
    if (!isReady) return
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams()
      if (safeCategory !== 'all') params.set('category', safeCategory)
      if (search.trim()) params.set('search', search.trim())
      const queryString = params.toString()
      const target = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname
      if (`${window.location.pathname}${window.location.search}` !== target) {
        window.history.replaceState(null, '', target)
      }
    }, 250)

    return () => window.clearTimeout(timer)
  }, [isReady, safeCategory, search])

  const normalizedSearch = search.trim().toLowerCase()
  const visible = projectRows.filter(
    project =>
      (safeCategory === 'all' || project.category === safeCategory) &&
      (!normalizedSearch ||
        `${project.title} ${project.stack} ${project.overview} ${project.tags.join(' ')} ${project.achievements.join(' ')}`
          .toLowerCase()
          .includes(normalizedSearch))
  )

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-md-between align-items-md-center gap-3 mb-5">
        <div className="d-flex flex-wrap gap-2">
          {projectCategories.map(([id, label]) => {
            const isActive = safeCategory === id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  const params = new URLSearchParams(window.location.search)
                  if (id === 'all') params.delete('category')
                  else params.set('category', id)
                  if (search.trim()) params.set('search', search.trim())
                  else params.delete('search')

                  const queryString = params.toString()
                  const target = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname
                  if (`${window.location.pathname}${window.location.search}` !== target) {
                    window.history.pushState(null, '', target)
                  }
                  setCategory(id)
                }}
                className={`btn btn-sm rounded-pill fw-medium px-3 text-decoration-none cg-button-filter ${isActive ? 'btn-primary bg-primary-subtle text-primary-emphasis border-primary-subtle' : 'btn-outline-secondary'}`}
              >
                {label}
              </button>
            )
          })}
        </div>
        <form
          role="search"
          autoComplete="off"
          className={`input-group cg-glass-surface rounded-pill align-items-center gap-2 px-3 py-2 ${styles['cg-project-search']}`}
          onSubmit={event => event.preventDefault()}
        >
          {category !== 'all' && <input type="hidden" name="category" value={category} />}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            name="search"
            value={search}
            placeholder="Search tech..."
            autoComplete="off"
            spellCheck={false}
            ref={searchInput}
            onChange={event => setSearch(event.target.value)}
            className={`form-control form-control-sm border-0 bg-transparent p-0 ${styles['cg-project-search-input']}`}
            aria-label="Search tech"
          />
          {search ? (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                searchInput.current?.focus()
              }}
              className={`btn btn-sm p-0 border-0 flex-shrink-0 ${styles['cg-project-search-clear']}`}
              aria-label="Clear search"
              title="Clear search"
            >
              ×
            </button>
          ) : null}
        </form>
      </div>
      <div className="d-flex flex-column gap-4">
        {visible.map(project => (
          <article key={project.id} className={`cg-glass-surface rounded-4 p-4 ${styles['cg-project-card']}`}>
            <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
              <div className="d-flex flex-wrap gap-2">
                <span className={`badge rounded-pill fw-medium bg-${project.categoryTone}-subtle text-${project.categoryTone}-emphasis border border-${project.categoryTone}-subtle`}>
                  {project.categoryTag}
                </span>
                <span className="badge rounded-pill fw-medium small bg-danger-subtle text-danger-emphasis border border-danger-subtle">{project.type}</span>
              </div>
              <div className="d-flex flex-wrap gap-2">
                <a
                  href={projectLinks[project.id].live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`badge rounded-pill text-decoration-none d-inline-flex align-items-center gap-1 fw-medium bg-success-subtle text-success-emphasis border border-success-subtle ${styles['cg-project-action-badge']} ${styles['cg-project-action-live']}`}
                >
                  Live App ↗
                </a>
                {projectLinks[project.id].repos.map(({ label, url }) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`badge rounded-pill text-decoration-none fw-medium bg-body-tertiary border cg-badge-neutral ${styles['cg-project-action-badge']} ${styles['cg-project-action-repo']}`}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <h2 className="fs-5 fw-semibold mb-1">{project.title}</h2>
            <p className="text-body-secondary mb-2 small">{project.stack}</p>
            <p className="text-body-secondary mb-3 small lh-base">{project.overview}</p>
            <div className="p-3 rounded-3 mb-3 bg-body-tertiary border">
              <h3 className="fs-6 fw-semibold mb-2">Key Architectural Achievements:</h3>
              <ul className="list-unstyled mb-0">
                {project.achievements.map((point, index) => (
                  <li key={index} className="mb-2 d-flex gap-2 small text-body-secondary lh-base">
                    <span className="text-primary" aria-hidden="true">•</span>{point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="badge rounded-3 fw-medium bg-body-tertiary border cg-badge-neutral">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
