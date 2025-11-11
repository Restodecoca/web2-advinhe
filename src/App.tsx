import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Tip } from './components/Tip'
import { Word } from './components/Word'
import { GuessForm } from './components/GuessForm'
import { LettersHistory } from './components/LettersHistory'
import { WORDS } from './utils/words'
import type { Challenge } from './utils/words'
import './app.css'

export default function App() {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null)
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [usedLetters, setUsedLetters] = useState<string[]>([])
  const MAX_ATTEMPTS = 10

  // Sorteia uma palavra ao iniciar
  useEffect(() => {
    startNewGame()
  }, [])

  function startNewGame() {
    const randomIndex = Math.floor(Math.random() * WORDS.length)
    setCurrentChallenge(WORDS[randomIndex])
    setGuessedLetters([])
    setUsedLetters([])
  }

  function handleGuess(letter: string) {
    // Verifica se já atingiu o limite de tentativas
    if (usedLetters.length >= MAX_ATTEMPTS) {
      return
    }

    setUsedLetters(prev => [...prev, letter])
    
    if (currentChallenge) {
      const wordLetters = currentChallenge.word.toUpperCase().split('')
      if (wordLetters.includes(letter)) {
        setGuessedLetters(prev => [...prev, letter])
      }
    }
  }

  // Verifica se o jogador ganhou
  useEffect(() => {
    if (!currentChallenge) return

    const wordLetters = [...new Set(currentChallenge.word.toUpperCase().split(''))]
    const hasWon = wordLetters.every(letter => guessedLetters.includes(letter))

    if (hasWon && guessedLetters.length > 0) {
      setTimeout(() => {
        alert('Parabéns! Você acertou a palavra!')
      }, 300)
    }
  }, [guessedLetters, currentChallenge])

  // Verifica se o jogador perdeu (10 tentativas sem acertar)
  useEffect(() => {
    if (!currentChallenge) return
    
    if (usedLetters.length === MAX_ATTEMPTS) {
      const wordLetters = [...new Set(currentChallenge.word.toUpperCase().split(''))]
      const hasWon = wordLetters.every(letter => guessedLetters.includes(letter))
      
      if (!hasWon) {
        setTimeout(() => {
          alert(`Você perdeu! A palavra era: ${currentChallenge.word}`)
          startNewGame()
        }, 300)
      }
    }
  }, [usedLetters, currentChallenge, guessedLetters])

  if (!currentChallenge) {
    return <div>Carregando...</div>
  }

  return (
    <div className="container">
      <div className="card">
        <Header />
        
        <Tip 
          title={currentChallenge.tip}
          onRestart={startNewGame}
          attemptsUsed={usedLetters.length}
        />
        
        <Word 
          word={currentChallenge.word}
          guessedLetters={guessedLetters}
        />
        
        <GuessForm 
          onGuess={handleGuess}
          usedLetters={usedLetters}
          disabled={usedLetters.length >= MAX_ATTEMPTS}
        />
        
        <LettersHistory 
          usedLetters={usedLetters}
          word={currentChallenge.word}
        />
      </div>
    </div>
  )
}