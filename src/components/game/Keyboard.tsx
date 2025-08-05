import { useMemo } from 'react';
import { calculateGuessStatuses } from '@/lib/gameUtils';

const KEY_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['enter', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'backspace'],
];

type KeyboardProps = {
  onKeyPress: (key: string) => void;
  guesses: string[];
  solution: string;
};

export default function Keyboard({ onKeyPress, guesses, solution }: KeyboardProps) {
  const keyStatuses = useMemo(() => {
    const statuses: { [key: string]: string } = {};

    guesses.forEach((guess) => {
      if (!guess) return;
      const guessStatuses = calculateGuessStatuses(guess, solution);

      guess.split('').forEach((letter, i) => {
        const currentStatus = guessStatuses[i];
        const existingStatus = statuses[letter];

        if (currentStatus === 'correct') {
          statuses[letter] = 'correct';
        } else if (currentStatus === 'present' && existingStatus !== 'correct') {
          statuses[letter] = 'present';
        } else if (!existingStatus) {
          statuses[letter] = 'absent';
        }
      });
    });
    return statuses;
  }, [guesses, solution]);

  return (
    <div className="keyboard">
      {KEY_ROWS.map((row, i) => (
        <div key={i}>
          {row.map((key) => {
            const status = keyStatuses[key] || '';
            return (
              <button
                key={key}
                data-key={key}
                className={`key ${status}`}
                onClick={() => onKeyPress(key)}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}