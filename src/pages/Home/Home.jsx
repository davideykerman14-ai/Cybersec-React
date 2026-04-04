import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import StatBadge from '../../components/StatBadge/StatBadge'
import ThreatCard from '../../components/ThreatCard/ThreatCard'
import TerminalText from '../../components/TerminalText/TerminalText'
import styles from './Home.module.css'

const recentThreats = [
  {
    id: 1,
    name: 'LockBit 3.0 Ransomware',
    type: 'Ransomware',
    severity: 'CRITIQUE',
    description: 'Nouvelle variante du ransomware LockBit ciblant les infrastructures critiques. Chiffrement AES-256 avec exfiltration de données avant chiffrement.',
    cve: 'CVE-2024-1234',
    date: '04 Avr 2026',
  },
  {
    id: 2,
    name: 'PhishStorm Campaign',
    type: 'Phishing',
    severity: 'ÉLEVÉE',
    description: 'Campagne de spear-phishing ciblant les employés du secteur financier via des emails imitant des communications internes RH.',
    cve: null,
    date: '03 Avr 2026',
  },
  {
    id: 3,
    name: 'Log4Shell Follow-up',
    type: 'Exploitation',
    severity: 'MOYENNE',
    description: "Tentatives continues d'exploitation de la vulnérabilité Log4Shell détectées sur des serveurs non patchés en production.",
    cve: 'CVE-2021-44228',
    date: '02 Avr 2026',
  },
]

const terminalLines = [
  'Initialisation du système CYBERSEC v2.6.1...',
  'Connexion aux flux de threat intelligence...',
  'Chargement des indicateurs de compromission...',
  'Scan des vulnérabilités actives en cours...',
  'Système opérationnel. Bienvenue, Analyste.',
]

export default function Home() {
  const [threatCount, setThreatCount] = useState(0)
  const [attackCount, setAttackCount] = useState(0)

  useEffect(() => {
    const t1 = setInterval(() => {
      setThreatCount(prev => {
        if (prev >= 1284) { clearInterval(t1); return 1284 }
        return prev + 17
      })
    }, 20)
    const t2 = setInterval(() => {
      setAttackCount(prev => {
        if (prev >= 47) { clearInterval(t2); return 47 }
        return prev + 1
      })
    }, 60)
    return () => { clearInterval(t1); clearInterval(t2) }
  }, [])

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.eyebrow}>
            <span className={styles.dot}></span>
            THREAT INTELLIGENCE PLATFORM
          </div>
          <h1 className={styles.title}>
            CYBER<span className={styles.accent}>SEC</span>
          </h1>
          <p className={styles.subtitle}>
            Surveillance en temps réel des cybermenaces mondiales. Analysez, détectez et répondez aux incidents de sécurité avant qu'ils ne causent des dommages.
          </p>
          <div className={styles.actions}>
            <Link to="/threats" className={styles.btnPrimary}>Voir les menaces →</Link>
            <Link to="/tools" className={styles.btnSecondary}>Outils de sécurité</Link>
          </div>
        </div>
        <div className={styles.heroTerminal}>
          <TerminalText lines={terminalLines} speed={35} />
        </div>
      </section>

      <section className={styles.stats}>
        <StatBadge label="Menaces détectées" value={threatCount.toLocaleString()} color="red" icon="⚠" />
        <StatBadge label="Attaques bloquées" value={attackCount} unit="k" color="green" icon="🛡" />
        <StatBadge label="CVE actives" value="3,891" color="orange" icon="◈" />
        <StatBadge label="Pays surveillés" value="142" color="cyan" icon="◉" />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>⚡</span> Menaces récentes
          </h2>
          <Link to="/threats" className={styles.seeAll}>Tout voir →</Link>
        </div>
        <div className={styles.threatGrid}>
          {recentThreats.map(t => (
            <ThreatCard key={t.id} {...t} />
          ))}
        </div>
      </section>
    </main>
  )
}
