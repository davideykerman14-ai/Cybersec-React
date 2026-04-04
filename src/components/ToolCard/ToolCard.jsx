import styles from './ToolCard.module.css'

export default function ToolCard({ name, category, description, tags, link, open }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.category}>{category}</span>
        <span className={`${styles.badge} ${open ? styles.open : styles.proprietary}`}>
          {open ? 'Open Source' : 'Propriétaire'}
        </span>
      </div>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.tags}>
        {tags.map((tag, i) => (
          <span key={i} className={styles.tag}>{tag}</span>
        ))}
      </div>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Voir l'outil →
        </a>
      )}
    </div>
  )
}
