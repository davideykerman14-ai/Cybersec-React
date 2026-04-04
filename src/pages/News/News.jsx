import { useState, useEffect } from 'react'
import NewsCard from '../../components/NewsCard/NewsCard'
import styles from './News.module.css'

const ALL_NEWS = [
  { id: 1, title: 'Violation massive de données chez un opérateur télécom européen : 47 millions de comptes exposés', source: 'BleepingComputer', date: '4 Avr 2026', summary: 'Un opérateur télécom majeur confirme une intrusion ayant conduit à l\'exfiltration de données personnelles de 47 millions d\'abonnés. Les données incluent noms, adresses et numéros IMSI.', tag: 'DATA BREACH', urgent: true },
  { id: 2, title: 'Microsoft corrige 6 zero-days dans le Patch Tuesday d\'avril 2026', source: 'Krebs on Security', date: '3 Avr 2026', summary: 'Le dernier cycle de mises à jour Microsoft corrige 89 vulnérabilités dont 6 zero-days activement exploitées, notamment dans Windows CLFS et Microsoft Exchange Server.', tag: 'PATCH', urgent: false },
  { id: 3, title: 'Démantèlement du réseau botnet DarkNexus : 14 suspects arrêtés dans 7 pays', source: 'Europol', date: '2 Avr 2026', summary: 'Une opération internationale coordonnée par Europol et le FBI a conduit au démantèlement de DarkNexus, un réseau de 2,3 millions d\'appareils infectés utilisé pour des attaques DDoS.', tag: 'OPÉRATION', urgent: false },
  { id: 4, title: 'Nouveau malware "GhostWrite" cible les systèmes SCADA industriels', source: 'The Hacker News', date: '1 Avr 2026', summary: 'Des chercheurs en sécurité ont identifié GhostWrite, un malware sophistiqué ciblant les systèmes de contrôle industriels SCADA dans les secteurs de l\'énergie et de l\'eau.', tag: 'MALWARE', urgent: true },
  { id: 5, title: 'La CISA publie de nouvelles directives pour la sécurisation des infrastructures cloud', source: 'CISA', date: '31 Mar 2026', summary: 'L\'agence américaine de cybersécurité publie un guide de 48 pages sur la sécurisation des environnements cloud hybrides, avec des recommandations spécifiques pour AWS, Azure et GCP.', tag: 'RÉGLEMENTATION', urgent: false },
  { id: 6, title: 'Fuite de code source du ransomware Conti 2.0 sur des forums underground', source: 'Recorded Future', date: '30 Mar 2026', summary: 'Le code source d\'une nouvelle version de Conti aurait été divulgué sur des forums cybercriminels, soulevant des craintes de prolifération de nouveaux ransomwares dérivés.', tag: 'RANSOMWARE', urgent: false },
]

const TAGS = ['Tous', 'DATA BREACH', 'PATCH', 'MALWARE', 'OPÉRATION', 'RÉGLEMENTATION', 'RANSOMWARE']

export default function News() {
  const [filter, setFilter] = useState('Tous')
  const [filtered, setFiltered] = useState(ALL_NEWS)
  const [lastUpdate, setLastUpdate] = useState('')

  useEffect(() => {
    const now = new Date()
    setLastUpdate(now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }))
  }, [])

  useEffect(() => {
    if (filter === 'Tous') setFiltered(ALL_NEWS)
    else setFiltered(ALL_NEWS.filter(n => n.tag === filter))
  }, [filter])

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <div className={styles.eyebrow}>CYBER INTELLIGENCE FEED</div>
          <h1 className={styles.title}>Actualités</h1>
          <p className={styles.subtitle}>
            Dernières nouvelles du monde de la cybersécurité.
          </p>
        </div>
        <div className={styles.liveIndicator}>
          <span className={styles.liveDot}></span>
          <span className={styles.liveText}>Mis à jour à {lastUpdate}</span>
        </div>
      </header>

      <div className={styles.filters}>
        {TAGS.map(tag => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`${styles.filterBtn} ${filter === tag ? styles.active : ''}`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((item, i) => (
          <div key={item.id} style={{ animationDelay: `${i * 0.06}s` }}>
            <NewsCard {...item} />
          </div>
        ))}
      </div>
    </main>
  )
}
