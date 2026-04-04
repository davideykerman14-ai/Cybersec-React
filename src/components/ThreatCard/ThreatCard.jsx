import styles from './ThreatCard.module.css'

const severityConfig = {
  CRITIQUE: { color: '#ff003c', icon: '◼', glow: '0 0 12px #ff003c66' },
  ÉLEVÉE:   { color: '#ff6b00', icon: '◆', glow: '0 0 12px #ff6b0066' },
  MOYENNE:  { color: '#ffd600', icon: '◇', glow: '0 0 12px #ffd60066' },
  FAIBLE:   { color: '#00ff88', icon: '○', glow: '0 0 12px #00ff8866' },
}

export default function ThreatCard({ name, type, severity, description, cve, date }) {
  const cfg = severityConfig[severity] || severityConfig['FAIBLE']

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.type}>{type}</span>
          <span className={styles.date}>{date}</span>
        </div>
        <span
          className={styles.severity}
          style={{ color: cfg.color, boxShadow: cfg.glow, borderColor: cfg.color }}
        >
          {cfg.icon} {severity}
        </span>
      </div>

      <h3 className={styles.name}>{name}</h3>
      {cve && <span className={styles.cve}>{cve}</span>}
      <p className={styles.description}>{description}</p>

      <div className={styles.footer}>
        <div className={styles.bar}>
          <div
            className={styles.barFill}
            style={{
              width: severity === 'CRITIQUE' ? '100%' : severity === 'ÉLEVÉE' ? '75%' : severity === 'MOYENNE' ? '50%' : '25%',
              background: cfg.color,
              boxShadow: cfg.glow,
            }}
          />
        </div>
      </div>
    </div>
  )
}
