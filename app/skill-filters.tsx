'use client'

import styles from './skills-matrix.module.scss'

type SkillFilterOption = {
  id: string
  label: string
  count: number
}

export default function SkillFilters({
  category,
  options,
  onCategoryChange,
}: {
  category: string
  options: SkillFilterOption[]
  onCategoryChange: (category: string) => void
}) {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-2 mt-2 mb-5">
      {options.map(({ id, label, count }) => {
        const isActive = category === id
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => {
              const params = new URLSearchParams(window.location.search)
              params.set('category', id)
              const target = `${window.location.pathname}?${params.toString()}`

              if (`${window.location.pathname}${window.location.search}` !== target) {
                window.history.pushState(null, '', target)
              }

              onCategoryChange(id)
            }}
            className={`btn btn-sm rounded-pill fw-medium px-3 text-decoration-none cg-button-filter btn-outline-secondary ${isActive ? styles['cg-skill-filter-active'] : ''}`}
          >
            {label}
            <span className={`badge rounded-pill ms-1 ${styles['cg-skill-filter-count']}`}>
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
