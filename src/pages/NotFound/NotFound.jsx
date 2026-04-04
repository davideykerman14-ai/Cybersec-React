import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import styles from './NotFound.module.css'

const glitchChars = '!@#$%^&*<>?/\\|{}[]0123456789ABCDEF'

function randomChar() {
  return glitchChars[Math.floor(Math.random() * glitchChars.length)]
}

export default function NotFound() {
  const [glitch, setGlitch] = useState('404')

  useEffect(() => {
    let count = 0
    const interval = setInterval(() => {
      if (count > 20) {
        setGlitch('404')
        clearInterval(interval)
        return
      }
      setGlitch(`${randomChar()}${randomChar()}${randomChar()}`)
      count++
    }, 60)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.errorCode}>{glitch}</div>
        <div className={styles.line}></div>
        <h1 className={styles.title}>ACCÈS REFUSÉ</h1>
        <p className={styles.message}>
          La ressource demandée n'existe pas ou vous n'avez pas les autorisations nécessaires pour y accéder.
        </p>
        <div className={styles.terminal}>
          <span className={styles.prompt}>$ </span>
          <span className={styles.cmd}>GET /route-inconnue</span>
          <span className={styles.status}> → 404 Not Found</span>
        </div>
        <Link to="/" className={styles.homeBtn}>
          ← Retour au dashboard
        </Link>
      </div>
    </main>
  )
}
