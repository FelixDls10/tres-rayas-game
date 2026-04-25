import { useState, useEffect } from 'react'

export const PLAYERS = {
  X: 'Ruben Yuca',
  O: 'Pedro El Suave',
}

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6],             // diagonales
]

const GAME_KEY = 'tres_rayas_state'

const calculateWinner = (squares) => {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], combo: [a, b, c] }
    }
  }
  return null
}

const getInitialState = () => {
  const stored = localStorage.getItem(GAME_KEY)
  if (stored) {
    const parsed = JSON.parse(stored)
    return parsed
  }
  return { board: Array(9).fill(null), isXNext: true }
}

export const useGameLogic = () => {
  const [state, setState] = useState(getInitialState)

  const { board, isXNext } = state

  useEffect(() => {
    localStorage.setItem(GAME_KEY, JSON.stringify(state))
  }, [state])

  const result = calculateWinner(board)
  const winner = result?.winner ?? null
  const winningCombo = result?.combo ?? []
  const isBoardFull = board.every(cell => cell !== null)
  const isGameOver = !!winner || isBoardFull

  const handlePlay = (index) => {
    if (board[index] !== null || isGameOver) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'

    setState({ board: newBoard, isXNext: !isXNext })
  }

  const resetGame = () => {
    setState({ board: Array(9).fill(null), isXNext: true })
    localStorage.removeItem(GAME_KEY)
  }

  return {
    board,
    isXNext,
    winner,
    winningCombo,
    isGameOver,
    isBoardFull,
    handlePlay,
    resetGame,
  }
}
