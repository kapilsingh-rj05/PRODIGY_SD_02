import React, { useState } from 'react'

const App = () => {

  const generateRandomNumber = () => Math.floor(Math.random() * 100) + 1

  const [targetNumber, setTargetNumber] = useState(generateRandomNumber)
  const [userGuess, setUserGuess] = useState('')
  const [message, setMessage] = useState('Guess a number between 1 and 100!')
  const [attempts, setAttempts] = useState(0)
  const [isGameOver, setIsGameOver] = useState(false)

  const handleGuessSubmit = (e) => {
    e.preventDefault()
    
    const guess = parseInt(userGuess, 10)
    if (isNaN(guess)) {
      setMessage('Please enter a valid number.')
      return
    }

    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)

    if (guess === targetNumber) {
      setMessage(`🎉 Correct! You won in ${nextAttempts} attempts!`)
      setIsGameOver(true)
    } else if (guess > targetNumber) {
      setMessage('📈 Too high! Try a lower number.')
    } else {
      setMessage('📉 Too low! Try a higher number.')
    }

    setUserGuess('') // Clear the input field for the next guess
  }

  const handleResetGame = () => {
    setTargetNumber(generateRandomNumber())
    setUserGuess('')
    setMessage('Guess a number between 1 and 100!')
    setAttempts(0)
    setIsGameOver(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-md">
        <h2 className="mb-2 text-2xl font-bold text-gray-800">
          Number Guessing Game
        </h2>
        
        {/* Status / Feedback Message */}
        <p className={`mb-6 text-sm font-medium ${isGameOver ? 'text-green-600 text-lg font-semibold' : 'text-gray-600'}`}>
          {message}
        </p>

        {!isGameOver ? (
          <form onSubmit={handleGuessSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <input
                type="number"
                min="1"
                max="100"
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                placeholder="Enter your guess"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-center text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition hover:bg-blue-700 active:scale-[0.98]"
            >
              Submit Guess
            </button>
          </form>
        ) : (
          <button
            onClick={handleResetGame}
            className="w-full rounded-lg bg-green-600 py-2 font-medium text-white transition hover:bg-green-700 active:scale-[0.98]"
          >
            Play Again
          </button>
        )}

        {/* Live Attempt Counter */}
        <div className="mt-6 text-xs text-gray-400">
          Total Attempts: <span className="font-semibold text-gray-600">{attempts}</span>
        </div>
      </div>
    </div>
  )
}

export default App