import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const links = [
  ['首頁', '/'], ['文章', '/blog'], ['關於 Ivan', '/about'], ['聯絡', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <NavLink to="/" className={styles.logo} aria-label="Ivan 個人博客首頁">
          <span className={styles.logoMark}>I</span>
          <span>Ivan's Notes</span>
          <small>programmer + life learner</small>
        </NavLink>
        <button className={styles.menuButton} onClick={() => setOpen(!open)} aria-label={open ? '關閉選單' : '開啟選單'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="主要導覽">
        {links.map(([label, to]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? styles.active : ''}>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
