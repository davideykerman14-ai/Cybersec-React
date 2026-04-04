import { useState, useEffect } from 'react'
import ToolCard from '../../components/ToolCard/ToolCard'
import styles from './Tools.module.css'

const ALL_TOOLS = [
  { id: 1, name: 'Nmap', category: 'Scan réseau', description: 'Scanner de ports et de réseau open source. Découvrez les hôtes actifs, services ouverts et systèmes d\'exploitation sur un réseau.', tags: ['réseau', 'scan', 'découverte'], link: 'https://nmap.org', open: true },
  { id: 2, name: 'Wireshark', category: 'Analyse réseau', description: 'Analyseur de paquets réseau leader de l\'industrie. Capturez et inspectez le trafic réseau en temps réel avec des filtres avancés.', tags: ['trafic', 'paquets', 'protocoles'], link: 'https://www.wireshark.org', open: true },
  { id: 3, name: 'Metasploit', category: 'Pentest', description: 'Framework de test d\'intrusion le plus utilisé au monde. Exploitez des vulnérabilités connues et testez la résistance de vos systèmes.', tags: ['exploit', 'pentest', 'payloads'], link: 'https://www.metasploit.com', open: true },
  { id: 4, name: 'Burp Suite', category: 'Web Security', description: 'Plateforme intégrée pour les tests de sécurité d\'applications web. Interceptez, modifiez et rejoignez des requêtes HTTP/S.', tags: ['web', 'proxy', 'fuzzing'], link: 'https://portswigger.net/burp', open: false },
  { id: 5, name: 'John the Ripper', category: 'Cryptanalyse', description: 'Outil de crackage de mots de passe open source. Supporte de nombreux formats de hash et attaques par dictionnaire ou brute force.', tags: ['password', 'hash', 'brute-force'], link: 'https://www.openwall.com/john/', open: true },
  { id: 6, name: 'Snort', category: 'IDS/IPS', description: 'Système de détection/prévention d\'intrusion réseau open source. Analyse le trafic en temps réel et alerte sur les comportements suspects.', tags: ['ids', 'ips', 'détection'], link: 'https://www.snort.org', open: true },
  { id: 7, name: 'Shodan', category: 'OSINT', description: 'Moteur de recherche pour les appareils connectés à internet. Identifiez les systèmes exposés et évaluez votre surface d\'attaque externe.', tags: ['osint', 'iot', 'exposition'], link: 'https://www.shodan.io', open: false },
  { id: 8, name: 'Volatility', category: 'Forensique', description: 'Framework d\'analyse forensique de la mémoire RAM. Extrayez des artefacts, processus et connexions depuis des dumps mémoire.', tags: ['forensique', 'mémoire', 'analyse'], link: 'https://www.volatilityfoundation.org', open: true },
  { id: 9, name: 'YARA', category: 'Détection malware', description: 'Outil de classification et détection de malwares par règles. Créez des signatures pour identifier des familles de logiciels malveillants.', tags: ['malware', 'signatures', 'règles'], link: 'https://virustotal.github.io/yara/', open: true },
]

const CATEGORIES = ['Toutes', ...new Set(ALL_TOOLS.map(t => t.category))]

export default function Tools() {
  const [filter, setFilter] = useState('Toutes')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const [filtered, setFiltered] = useState(ALL_TOOLS)

  useEffect(() => {
    let result = ALL_TOOLS
    if (filter !== 'Toutes') result = result.filter(t => t.category === filter)
    if (onlyOpen) result = result.filter(t => t.open)
    setFiltered(result)
  }, [filter, onlyOpen])

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <div className={styles.eyebrow}>ARSENAL</div>
          <h1 className={styles.title}>Outils de sécurité</h1>
          <p className={styles.subtitle}>
            Sélection d'outils professionnels utilisés par les équipes Red Team et Blue Team.
          </p>
        </div>
      </header>

      <div className={styles.controls}>
        <div className={styles.categories}>
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`${styles.catBtn} ${filter === c ? styles.active : ''}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={onlyOpen}
            onChange={e => setOnlyOpen(e.target.checked)}
            className={styles.checkbox}
          />
          <span className={styles.toggleLabel}>Open Source uniquement</span>
        </label>
      </div>

      <div className={styles.grid}>
        {filtered.map((tool, i) => (
          <div key={tool.id} style={{ animationDelay: `${i * 0.05}s` }}>
            <ToolCard {...tool} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={styles.empty}>
          <span>◎</span>
          <p>Aucun outil pour ces filtres.</p>
        </div>
      )}
    </main>
  )
}
