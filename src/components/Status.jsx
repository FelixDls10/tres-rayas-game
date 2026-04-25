import { X, Circle, Trophy, Handshake } from 'lucide-react'
import { PLAYERS } from '../hooks/useGameLogic'
import './Status.css'

export const Status = ({ winner, isXNext, isBoardFull }) => {
  if (winner) {
    const winnerName = PLAYERS[winner]
    const loserName  = PLAYERS[winner === 'X' ? 'O' : 'X']
    return (
      <div className={`status status--win status--${winner.toLowerCase()}`}>
        <Trophy size={18} strokeWidth={2} className="status-icon" />
        <div className="status-win-content">
          <span className="status-winner-name">{winnerName} gana</span>
          <span className="status-message status-message--win">El hueso que duro</span>
          <span className="status-message status-message--lose">Mierda {loserName} te jodiste</span>
        </div>
        {winner === 'X'
          ? <X size={16} strokeWidth={2.5} className="status-mark" />
          : <Circle size={14} strokeWidth={2.5} className="status-mark" />
        }
      </div>
    )
  }

  if (isBoardFull) {
    return (
      <div className="status status--draw">
        <Handshake size={18} strokeWidth={2} />
        <span>Empate — ambos jugadores son iguales</span>
      </div>
    )
  }

  const currentName = PLAYERS[isXNext ? 'X' : 'O']
  return (
    <div className={`status status--turn status--${isXNext ? 'x' : 'o'}`}>
      {isXNext
        ? <X size={16} strokeWidth={2.5} />
        : <Circle size={14} strokeWidth={2.5} />
      }
      <span>Turno de <strong>{currentName}</strong></span>
    </div>
  )
}
