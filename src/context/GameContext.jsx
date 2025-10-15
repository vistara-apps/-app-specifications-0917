import React, { createContext, useContext, useState, useCallback } from 'react';

const GameContext = createContext();

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  // Game state
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [gameStatus, setGameStatus] = useState('playing'); // playing, waiting, ended

  // NFT pieces collection
  const [nftPieces] = useState([
    // X Pieces
    { id: 'basic-x', name: 'Basic X', type: 'X', symbol: '✗', rarity: 'common' },
    { id: 'sharp-x', name: 'Sharp X', type: 'X', symbol: '⚔️', rarity: 'rare' },
    { id: 'flame-x', name: 'Flame X', type: 'X', symbol: '🔥', rarity: 'epic' },
    { id: 'crown-x', name: 'Crown X', type: 'X', symbol: '👑', rarity: 'legendary' },
    // O Pieces
    { id: 'basic-o', name: 'Basic O', type: 'O', symbol: '○', rarity: 'common' },
    { id: 'star-o', name: 'Star O', type: 'O', symbol: '⭐', rarity: 'rare' },
    { id: 'gem-o', name: 'Gem O', type: 'O', symbol: '💠', rarity: 'epic' },
    { id: 'crystal-o', name: 'Crystal O', type: 'O', symbol: '💎', rarity: 'legendary' },
  ]);

  // Currently equipped pieces
  const [equippedPieces, setEquippedPieces] = useState({
    X: { id: 'basic-x', name: 'Basic X', symbol: '✗', rarity: 'common' },
    O: { id: 'basic-o', name: 'Basic O', symbol: '○', rarity: 'common' }
  });

  // Player stats
  const [stats, setStats] = useState({
    wins: 42,
    losses: 18,
    streak: 3,
    elo: 1632,
    tokens: 2.456
  });

  // Check for winner
  const checkWinner = useCallback((gameBoard) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
        return { winner: gameBoard[a], line };
      }
    }

    if (gameBoard.every(cell => cell)) {
      return { winner: 'draw', line: null };
    }

    return { winner: null, line: null };
  }, []);

  // Make a move
  const makeMove = useCallback((index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result.winner) {
      setWinner(result.winner);
      setGameStatus('ended');
      
      // Update stats if player wins
      if (result.winner === 'X') {
        setStats(prev => ({
          ...prev,
          wins: prev.wins + 1,
          streak: prev.streak + 1,
          elo: prev.elo + 25,
          tokens: prev.tokens + 0.005
        }));
      } else if (result.winner === 'O') {
        setStats(prev => ({
          ...prev,
          losses: prev.losses + 1,
          streak: 0,
          elo: Math.max(prev.elo - 15, 1000)
        }));
      }
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  }, [board, currentPlayer, winner, checkWinner]);

  // Reset game
  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameStatus('playing');
  }, []);

  // Equip NFT piece
  const equipPiece = useCallback((pieceId) => {
    const piece = nftPieces.find(p => p.id === pieceId);
    if (piece) {
      setEquippedPieces(prev => ({
        ...prev,
        [piece.type]: piece
      }));
    }
  }, [nftPieces]);

  const value = {
    // Game state
    board,
    currentPlayer,
    winner,
    gameStatus,
    
    // Actions
    makeMove,
    resetGame,
    
    // NFT system
    nftPieces,
    equippedPieces,
    equipPiece,
    
    // Stats
    stats
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};