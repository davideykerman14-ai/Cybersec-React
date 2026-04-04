import styles from './StatBadge.module.css'

export default function StatBadge({ label, value, unit = '', color = 'green', icon }) {
  return (
    <div className={`${styles.badge} ${styles[color]}`}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <div className={styles.content}>
        <span className={styles.value}>
          {value}<span className={styles.unit}>{unit}</span>
        </span>
        <span className={styles.label}>{label}</span>
      </div>
    </div>
  )
}
