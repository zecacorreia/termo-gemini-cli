export const calculateGuessStatuses = (guess: string, solution: string) => {
  const statuses: string[] = Array(5).fill('absent');
  const solutionCounts: { [key: string]: number } = {};

  // Populate solutionCounts
  for (const char of solution) {
    solutionCounts[char] = (solutionCounts[char] || 0) + 1;
  }

  // First pass: Mark correct (green) letters
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      statuses[i] = 'correct';
      solutionCounts[guess[i]]--;
    }
  }

  // Second pass: Mark present (yellow) letters
  for (let i = 0; i < 5; i++) {
    if (statuses[i] === 'absent') { // Only process if not already marked correct
      if (solutionCounts[guess[i]] > 0) {
        statuses[i] = 'present';
        solutionCounts[guess[i]]--;
      }
    }
  }
  return statuses;
};
