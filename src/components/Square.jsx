import { X, Circle } from 'lucide-react'
import './Square.css'

export const Square = ({ value, onClick, isWinning, disabled }) => {
  return (
    <button
      className={[
        'square',
        value ? `square--${value.toLowerCase()}` : '',
        isWinning ? 'square--winning' : '',
      ].join(' ')}
      onClick={onClick}
      disabled={disabled || !!value}
      aria-label={`Casilla ${value ? 'marcada con ' + value : 'vacía'}`}
    >
      {value === 'X' && <X size={40} strokeWidth={2.5} />}
      {value === 'O' && <Circle size={36} strokeWidth={2.5} />}
    </button>
  )
}
