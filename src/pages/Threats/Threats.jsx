import { useState, useEffect } from 'react'
import ThreatCard from '../../components/ThreatCard/ThreatCard'
import styles from './Threats.module.css'

const ALL_THREATS = [
  { id: 1, name: 'LockBit 3.0 Ransomware', type: 'Ransomware', severity: 'CRITIQUE', description: 'Nouvelle variante LockBit ciblant les infrastructures critiques avec double extorsion et exfiltration avant chiffrement AES-256.', cve: 'CVE-2024-1234', date: '04 Avr 2026' },
  { id: 2, name: 'PhishStorm Campaign', type: 'Phishing', severity: 'ÉLEVÉE', description: 'Campagne de spear-phishing ciblant les employés du secteur financier via des emails imitant des communications internes RH.', cve: null, date: '03 Avr 2026' },
  { id: 3, name: 'Log4Shell Follow-up', type: 'Exploitation', severity: 'MOYENNE', description: " Tentatives d'exploitation de la vulnérabilité Log4Shell sur des serveurs non patchés en production.', cve: 'CVE-2021-44228', date: '02 Avr 2026' "},
  { id: 4, name: 'SolarStrike APT', type: 'APT', severity: 'CRITIQUE', description: 'Groupe APT soutenu par un État ciblant les ministères européens via supply chain compromise. Attribution à un acteur russophone.', cve: 'CVE-2024-5678', date: '01 Avr 2026' },
  { id: 5, name: 'CryptoJack Miner', type: 'Cryptojacking', severity: 'FAIBLE', description: 'Script de minage de cryptomonnaie injecté dans des paquets npm populaires. Consommation CPU anormale comme indicateur principal.', cve: null, date: '31 Mar 2026' },
  { id: 6, name: 'MiMi Backdoor v4', type: 'Backdoor', severity: 'ÉLEVÉE', description: "Backdoor multi-plateforme utilisant le protocole HTTPS pour l'exfiltration. Détection difficile via trafic légitime.', cve: 'CVE-2024-9101', date: '30 Mar 2026' "},
  { id: 7, name: 'DDoS Botnet Mirai-X', type: 'DDoS', severity: 'ÉLEVÉE', description: "Nouvelle variante de Mirai ciblant les appareils IoT industriels. Capable d'attaques DDoS volumétriques dépassant 2 Tbps.', cve: null, date: '29 Mar 2026' "},
  { id: 8, name: 'SQLi Mass Scanner', type: 'Exploitation', severity: 'MOYENNE', description: " Outil d'automatisation d'injection SQL ciblant massivement les CMS WordPress et Joomla non mis à jour.', cve: 'CVE-2024-3344', date: '28 Mar 2026 "},
  { id: 9, name: 'ZeroClick iMessage', type: 'Zero-Day', severity: 'CRITIQUE', description: " Exploitation zero-click sur iMessage permettant l'installation de spyware sans interaction utilisateur. Utilisé contre des journalistes.', cve: 'CVE-2026-0042', date: '27 Mar 2026' "},
]

const SEVERITIES = ['Toutes', 'CRITIQUE', 'ÉLEVÉE', 'MOYENNE', 'FAIBLE']

export default function Threats() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Toutes')
  const [filtered, setFiltered] = useState(ALL_THREATS)

  useEffect(() => {
    let result = ALL_THREATS
    if (filter !== 'Toutes') {
      result = result.filter(t => t.severity === filter)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.type.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      )
    }
    setFiltered(result)
  }, [search, filter])

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <div className={styles.eyebrow}>THREAT INTELLIGENCE</div>
          <h1 className={styles.title}>Base de menaces</h1>
          <p className={styles.subtitle}>
            Catalogue des cybermenaces actives et vulnérabilités récentes. Mis à jour en continu.
          </p>
        </div>
        <div className={styles.counter}>
          <span className={styles.counterNum}>{filtered.length}</span>
          <span className={styles.counterLabel}>menaces affichées</span>
        </div>
      </header>

      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            type="text"
            placeholder="Rechercher une menace, un type, une description..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.filters}>
          {SEVERITIES.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`${styles.filterBtn} ${filter === s ? styles.active : ''}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>◎</span>
          <p>Aucune menace trouvée pour ces critères.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((t, i) => (
            <div key={t.id} style={{ animationDelay: `${i * 0.05}s` }}>
              <ThreatCard {...t} />
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
