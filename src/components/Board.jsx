import { Square } from './Square'
import './Board.css'

export const Board = ({ board, onSquareClick, winningCombo, isGameOver }) => {
  return (
    <div className="board">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningCombo.includes(index)}
          disabled={isGameOver}
        />
      ))}
    </div>
  )
}
