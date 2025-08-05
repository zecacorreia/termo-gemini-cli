'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Grid from './Grid';
import Keyboard from './Keyboard';
import HowToPlayModal from './HowToPlayModal';

export default function Game() {
  const [solution, setSolution] = useState('');
  const [validWords, setValidWords] = useState<string[]>([]);
  const [guesses, setGuesses] = useState<string[]>(Array(6).fill(''));
  const [currentGuess, setCurrentGuess] = useState('');
  const [currentRow, setCurrentRow] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [message, setMessage] = useState('');
  const [cursorPosition, setCursorPosition] = useState(0);
  const [showHowToPlayModal, setShowHowToPlayModal] = useState(false);

  // Refs para acessar os valores mais recentes dos estados dentro de useCallback
  const currentGuessRef = useRef(currentGuess);
  const cursorPositionRef = useRef(cursorPosition);
  const isGameOverRef = useRef(isGameOver);
  const currentRowRef = useRef(currentRow);
  const solutionRef = useRef(solution);
  const validWordsRef = useRef(validWords);

  // Atualiza os refs sempre que os estados mudam
  useEffect(() => {
    currentGuessRef.current = currentGuess;
    cursorPositionRef.current = cursorPosition;
    isGameOverRef.current = isGameOver;
    currentRowRef.current = currentRow;
    solutionRef.current = solution;
    validWordsRef.current = validWords;
  }, [currentGuess, cursorPosition, isGameOver, currentRow, solution, validWords]);

  const fetchAndSetNewWord = useCallback(async () => {
    try {
      const response = await fetch('/api/words');
      const words = await response.json();
      setValidWords(words);
      const newSolution = words[Math.floor(Math.random() * words.length)].toLowerCase();
      setSolution(newSolution);
      console.log("Palavra secreta:", newSolution);
    } catch (error) {
      console.error("Erro ao buscar palavras:", error);
      setMessage("Erro ao carregar o jogo. Tente novamente.");
    }
  }, []);

  useEffect(() => {
    fetchAndSetNewWord();
  }, [fetchAndSetNewWord]);

  const resetGame = useCallback(() => {
    setGuesses(Array(6).fill(''));
    setCurrentGuess('');
    setCurrentRow(0);
    setIsGameOver(false);
    setMessage('');
    setCursorPosition(0);
    fetchAndSetNewWord();
  }, [fetchAndSetNewWord]);

  const processGuess = useCallback(() => {
    const latestCurrentGuess = currentGuessRef.current;
    const latestSolution = solutionRef.current;
    const latestValidWords = validWordsRef.current;
    const latestCurrentRow = currentRowRef.current;

    if (latestCurrentGuess.length !== 5) {
      setMessage('A palavra deve ter 5 letras.');
      setTimeout(() => setMessage(''), 2000);
      return;
    }

    if (!latestValidWords.includes(latestCurrentGuess)) {
      setMessage('Palavra não encontrada na lista.');
      setTimeout(() => setMessage(''), 2000);
      return;
    }

    setGuesses(prevGuesses => {
      const newGuesses = [...prevGuesses];
      newGuesses[latestCurrentRow] = latestCurrentGuess;
      return newGuesses;
    });
    
    if (latestCurrentGuess === latestSolution) {
      setMessage('Você venceu!');
      setIsGameOver(true);
    } else if (latestCurrentRow === 5) {
      setMessage(`Fim de jogo! A palavra era: ${latestSolution.toUpperCase()}`);
      setIsGameOver(true);
    }
    
    setCurrentRow(prevRow => prevRow + 1);
    setCurrentGuess('');
    setCursorPosition(0);
  }, []); // Dependências minimizadas

  const handleKeyPress = useCallback((key: string) => {
    const latestIsGameOver = isGameOverRef.current;
    const latestCurrentRow = currentRowRef.current;
    const latestCurrentGuess = currentGuessRef.current;
    const latestCursorPosition = cursorPositionRef.current;

    if (latestIsGameOver || latestCurrentRow > 5) return;

    if (key === 'enter') {
      processGuess();
    } else if (key === 'backspace') {
      if (latestCurrentGuess.length > 0 && latestCursorPosition > 0) {
        const newGuess = latestCurrentGuess.slice(0, latestCursorPosition - 1) + latestCurrentGuess.slice(latestCursorPosition);
        setCurrentGuess(newGuess);
        setCursorPosition(latestCursorPosition - 1);
      } else if (latestCurrentGuess.length > 0 && latestCursorPosition === 0) {
        // Se o cursor estiver no início e backspace for pressionado, não faz nada ou ajusta conforme a UX desejada
      }
    } else if (key === 'arrowleft') {
      setCursorPosition(prev => Math.max(0, prev - 1));
    } else if (key === 'arrowright') {
      setCursorPosition(prev => Math.min(latestCurrentGuess.length, prev + 1));
    } else if (latestCurrentGuess.length < 5 && /^[a-zA-Zçãõéíóúâêô]$/.test(key) && key.length === 1) {
      const newGuess = latestCurrentGuess.slice(0, latestCursorPosition) + key.toLowerCase() + latestCurrentGuess.slice(latestCursorPosition);
      setCurrentGuess(newGuess);
      setCursorPosition(latestCursorPosition + 1);
    }
  }, [processGuess]); // Dependências minimizadas

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      handleKeyPress(event.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]); // Apenas handleKeyPress é uma dependência aqui

  return (
    <div className="game-container">
      <h1>Termo</h1>
      {message && <div className="message">{message}</div>}
      <Grid guesses={guesses} currentGuess={currentGuess} currentRow={currentRow} solution={solution} cursorPosition={cursorPosition} />
      <Keyboard onKeyPress={handleKeyPress} guesses={guesses} solution={solution} />
      {isGameOver && (
        <button onClick={resetGame} className="new-game-button">
          Novo Jogo
        </button>
      )}
      <button onClick={() => setShowHowToPlayModal(true)} className="how-to-play-button">
        Como Jogar
      </button>
      <HowToPlayModal isOpen={showHowToPlayModal} onClose={() => setShowHowToPlayModal(false)} />
    </div>
  );
}
