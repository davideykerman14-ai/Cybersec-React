import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo}>⬡</span>
        <span className={styles.brandName}>CYBER<span className={styles.brandAccent}>SEC</span></span>
      </div>

      <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span></span><span></span><span></span>
      </button>

      <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkIcon}>◈</span> Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/threats" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkIcon}>⚠</span> Menaces
          </NavLink>
        </li>
        <li>
          <NavLink to="/tools" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkIcon}>⚙</span> Outils
          </NavLink>
        </li>
        <li>
          <NavLink to="/news" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link} onClick={() => setMenuOpen(false)}>
            <span className={styles.linkIcon}>◉</span> Actualités
          </NavLink>
        </li>
      </ul>

      <div className={styles.status}>
        <span className={styles.statusDot}></span>
        <span className={styles.statusText}>SECURE</span>
      </div>
    </nav>
  )
}
