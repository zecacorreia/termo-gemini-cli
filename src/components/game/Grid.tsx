import { calculateGuessStatuses } from '@/lib/gameUtils';

type GridProps = {
  guesses: string[];
  currentGuess: string;
  currentRow: number;
  solution: string;
  cursorPosition: number; // Nova prop para a posição do cursor
};

export default function Grid({ guesses, currentGuess, currentRow, solution, cursorPosition }: GridProps) {
  return (
    <div className="grid-container">
      <div className="grid">
        {guesses.map((guess, i) => {
          const isCurrentRow = i === currentRow;
          const displayGuess = isCurrentRow ? currentGuess : guess;
          const tileStatuses = isCurrentRow ? Array(5).fill('tile') : calculateGuessStatuses(guess, solution);

          return (
            <div key={i} className="row">
              {Array(5)
                .fill(0)
                .map((_, j) => (
                  <div
                    key={j}
                    className={`tile ${tileStatuses[j]} ${isCurrentRow && j === cursorPosition ? 'cursor-tile' : ''}`}
                  >
                    {displayGuess[j]}
                  </div>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
