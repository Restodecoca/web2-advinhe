import { useState } from 'react'
import type { FormEvent } from 'react'
import styles from './styles.module.css'

interface GuessFormProps {
  onGuess: (letter: string) => void
  usedLetters: string[]
  disabled?: boolean
}

export function GuessForm({ onGuess, usedLetters, disabled = false }: GuessFormProps) {
  const [letter, setLetter] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    
    if (!letter || disabled) return
    
    const upperLetter = letter.toUpperCase()
    
    if (usedLetters.includes(upperLetter)) {
      alert('Esta letra já foi utilizada!')
      setLetter('')
      return
    }
    
    onGuess(upperLetter)
    setLetter('')
  }

  function handleInputChange(value: string) {
    const onlyLetters = value.replace(/[^a-zA-Z]/g, '')
    setLetter(onlyLetters.slice(0, 1))
  }

  return (
    <div className={styles.container}>
      <label className={styles.label}>Palpite</label>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          className={styles.input}
          value={letter}
          onChange={(e) => handleInputChange(e.target.value)}
          maxLength={1}
          disabled={disabled}
        />
        
        <button type="submit" className={styles.button} disabled={disabled}>
          Confirmar
        </button>
      </form>
    </div>
  )
}
