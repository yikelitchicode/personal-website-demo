import { BriefcaseBusiness, Code2, Palette } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>© {new Date().getFullYear()} Ivan 的個人博客 · 記錄每一次學習與成長</span>
        <div className={styles.socials}>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="Ivan 的 LinkedIn"><BriefcaseBusiness /></a>
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Ivan 的 GitHub"><Code2 /></a>
          <a href="https://medium.com" target="_blank" rel="noreferrer" aria-label="Ivan 的寫作平台"><Palette /></a>
        </div>
      </div>
    </footer>
  )
}
