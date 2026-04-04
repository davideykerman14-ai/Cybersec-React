import styles from './NewsCard.module.css'

export default function NewsCard({ title, source, date, summary, tag, urgent }) {
  return (
    <article className={`${styles.card} ${urgent ? styles.urgent : ''}`}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.source}>{source}</span>
          <span className={styles.sep}>•</span>
          <span className={styles.date}>{date}</span>
        </div>
        <span className={`${styles.tag} ${urgent ? styles.tagUrgent : ''}`}>{tag}</span>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.summary}>{summary}</p>
      <button className={styles.readMore}>Lire l'article →</button>
    </article>
  )
}
