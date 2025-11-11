import styles from './styles.module.css'

interface LettersHistoryProps {
  usedLetters: string[]
  word: string
}

export function LettersHistory({ usedLetters, word }: LettersHistoryProps) {
  const wordLetters = word.toUpperCase().split('')
  
  return (
    <div className={styles.container}>
      <hr className={styles.divider} />
      
      <span className={styles.title}>Letras utilizadas</span>
      
      <div className={styles.letters}>
        {usedLetters.map((letter, index) => {
          const isCorrect = wordLetters.includes(letter)
          return (
            <div 
              key={index} 
              className={`${styles.letter} ${isCorrect ? styles.correct : styles.incorrect}`}>
              {letter}
            </div>
          )
        })}
      </div>
    </div>
  )
}
