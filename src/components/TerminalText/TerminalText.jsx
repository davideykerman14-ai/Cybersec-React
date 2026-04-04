import { useState, useEffect } from 'react'
import styles from './TerminalText.module.css'

export default function TerminalText({ lines, speed = 40 }) {
  const [displayed, setDisplayed] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)

  useEffect(() => {
    if (currentLine >= lines.length) return

    const line = lines[currentLine]

    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayed(prev => {
          const updated = [...prev]
          if (!updated[currentLine]) updated[currentLine] = ''
          updated[currentLine] = line.slice(0, currentChar + 1)
          return updated
        })
        setCurrentChar(c => c + 1)
      }, speed)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(l => l + 1)
        setCurrentChar(0)
      }, 300)
      return () => clearTimeout(timeout)
    }
  }, [currentLine, currentChar, lines, speed])

  return (
    <div className={styles.terminal}>
      <div className={styles.terminalBar}>
        <span className={styles.dot} style={{ background: '#ff5f57' }}></span>
        <span className={styles.dot} style={{ background: '#febc2e' }}></span>
        <span className={styles.dot} style={{ background: '#28c840' }}></span>
        <span className={styles.terminalTitle}>root@cybersec:~</span>
      </div>
      <div className={styles.terminalBody}>
        {displayed.map((line, i) => (
          <div key={i} className={styles.line}>
            <span className={styles.prompt}>$ </span>
            <span className={styles.text}>{line}</span>
            {i === currentLine && currentChar < (lines[currentLine]?.length || 0) && (
              <span className={styles.cursor}>▌</span>
            )}
          </div>
        ))}
        {currentLine < lines.length && displayed.length <= currentLine && (
          <div className={styles.line}>
            <span className={styles.prompt}>$ </span>
            <span className={styles.cursor}>▌</span>
          </div>
        )}
        {currentLine >= lines.length && (
          <div className={styles.line}>
            <span className={styles.prompt}>$ </span>
            <span className={styles.cursor}>▌</span>
          </div>
        )}
      </div>
    </div>
  )
}
