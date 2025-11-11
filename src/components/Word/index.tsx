import styles from './styles.module.css'

interface WordProps {
  word: string
  guessedLetters: string[]
}

export function Word({ word, guessedLetters }: WordProps) {
  return (
    <div className={styles.word}>
      {word.split('').map((letter, index) => {
        const isGuessed = guessedLetters.includes(letter.toUpperCase())
        return (
          <div 
            key={index} 
            className={`${styles.wordLetter} ${isGuessed ? styles.revealed : ''}`}
          >
            {isGuessed && letter.toUpperCase()}
          </div>
        )
      })}
    </div>
  )
}
