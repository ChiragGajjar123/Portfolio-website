'use client'

import styles from './site-chrome.module.scss'
import { RouteProgress, SiteHeader } from './site-chrome-interactions'

export default function SiteChrome({
  children,
  footer,
}: {
  children: React.ReactNode
  footer: React.ReactNode
}) {
  return (
    <div className={styles['cg-site-chrome']}>
      <RouteProgress />
      <div
        className={`position-fixed top-0 start-0 w-100 h-100 overflow-hidden ${styles['cg-background']}`}
        aria-hidden="true"
      >
        <div className={`position-absolute top-0 start-0 w-100 h-100 ${styles['cg-grid-mesh']}`} />
        <div className={`${styles['cg-orb']} ${styles['cg-orb-blue']}`} />
        <div className={`${styles['cg-orb']} ${styles['cg-orb-red']}`} />
        <div className={`${styles['cg-orb']} ${styles['cg-orb-yellow']}`} />
        <div className={`${styles['cg-orb']} ${styles['cg-orb-green']}`} />
      </div>
      <SiteHeader />
      <main className="main-content">{children}</main>
      {footer}
    </div>
  )
}
