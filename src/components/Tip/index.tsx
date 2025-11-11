import styles from './styles.module.css'
import tipIcon from '../../assets/tip.svg'
import restartIcon from '../../assets/restart.svg'

interface TipProps {
  title: string
  onRestart: () => void
  attemptsUsed: number
}

export function Tip({ title, onRestart, attemptsUsed }: TipProps) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.tipTitle}>
          <span className={styles.attemptsNumber}>{attemptsUsed}</span>
          <span className={styles.attemptsText}> de 10 tentativas</span>
        </span>
        <button onClick={onRestart} className={styles.restartButton}>
          <img src={restartIcon} alt="Reiniciar"/>
        </button>
      </div>
      
      <div className={styles.tip}>
        <img src={tipIcon} alt="Dica"/>
        <div className={styles.tipContent}>
          <h3 className={styles.tipContentTitle}>Dica</h3>
          <p className={styles.tipDescription}>{title}</p>
        </div>
      </div>
    </div>
  )
}
