import { useRef, useEffect } from 'react'
import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useGameLogic, PLAYERS } from '../hooks/useGameLogic'
import { useTheme } from '../hooks/useTheme'
import { Board } from './Board'
import { Status } from './Status'
import { ThemeToggle } from './ThemeToggle'
import './Game.css'

const INITIAL_VOLUME = 0.25 // arranca bajito: 25%

export const Game = () => {
  const { board, isXNext, winner, winningCombo, isGameOver, isBoardFull, handlePlay, resetGame } =
    useGameLogic()
  const { theme, toggleTheme } = useTheme()

  const audioRef  = useRef(null)
  const volumeRef = useRef(INITIAL_VOLUME)

  // Configurar volumen inicial al montar
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = INITIAL_VOLUME
    }
  }, [])

  // Reproducir música continuamente desde el inicio
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.play().catch(() => {}) // ignorar autoplay policy en silencio
  }, [])

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value)
    volumeRef.current = val
    if (audioRef.current) {
      audioRef.current.volume = val
    }
  }

  const handleReset = () => {
    resetGame()
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    }
  }

  const isMuted = volumeRef.current === 0

  return (
    <div className="game-card">
      {/* Audio */}
      <audio ref={audioRef} src="/Es_Mejor.mp3" loop={true} preload="auto" />

      {/* Header */}
      <div className="game-header">
        <div className="game-header-left">
          <img src="/rd-flag.png" alt="Bandera Dominicana" className="flag-icon" />
          <div>
            <h1 className="game-title">Tres Rayas</h1>
            <p className="game-tagline">RD Edition</p>
          </div>
        </div>
        <div className="game-header-right">
          {/* Regulador de volumen */}
          <div className="volume-control" title="Volumen de la música">
            {isMuted
              ? <VolumeX size={15} strokeWidth={2} className="volume-icon" />
              : <Volume2 size={15} strokeWidth={2} className="volume-icon" />
            }
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              defaultValue={INITIAL_VOLUME}
              onChange={handleVolumeChange}
              className="volume-slider"
              aria-label="Regulador de volumen"
            />
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </div>

      {/* Divider */}
      <div className="divider" />

      {/* Players */}
      <div className="players-row">
        <div className={`player-badge player-badge--x ${isXNext && !isGameOver ? 'player-badge--active' : ''}`}>
          <span className="player-name">{PLAYERS.X}</span>
          <span className="player-symbol">X</span>
        </div>
        <span className="vs-text">vs</span>
        <div className={`player-badge player-badge--o ${!isXNext && !isGameOver ? 'player-badge--active' : ''}`}>
          <span className="player-symbol">O</span>
          <span className="player-name">{PLAYERS.O}</span>
        </div>
      </div>

      {/* Status */}
      <Status winner={winner} isXNext={isXNext} isBoardFull={isBoardFull} />

      {/* Board */}
      <Board
        board={board}
        onSquareClick={handlePlay}
        winningCombo={winningCombo}
        isGameOver={isGameOver}
      />

      {/* Reset */}
      <button className="btn-reset" onClick={handleReset}>
        <RotateCcw size={15} strokeWidth={2.5} />
        Reiniciar Partida
      </button>

      {/* Footer */}
      <p className="game-footer">
        El estado de la partida se guarda automáticamente
      </p>
    </div>
  )
}
