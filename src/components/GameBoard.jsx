import React, { useState, useEffect } from 'react';
import { useGameContext } from '../context/GameContext';
import { Trophy, Zap, Users } from 'lucide-react';

const GameBoard = () => {
  const { 
    board, 
    currentPlayer, 
    winner, 
    gameStatus,
    makeMove, 
    resetGame,
    equippedPieces,
    stats 
  } = useGameContext();

  const [winningLine, setWinningLine] = useState(null);
  const [lastMove, setLastMove] = useState(null);

  const handleCellClick = (index) => {
    if (board[index] || winner || gameStatus !== 'playing') return;
    
    makeMove(index);
    setLastMove(index);
  };

  const renderCell = (index) => {
    const value = board[index];
    const isWinningCell = winningLine?.includes(index);
    const isLastMove = lastMove === index;
    
    return (
      <button
        key={index}
        onClick={() => handleCellClick(index)}
        className={`game-cell ${isWinningCell ? 'bg-success/20 border-success' : ''} ${
          isLastMove ? 'ring-2 ring-primary' : ''
        }`}
        disabled={!!value || winner || gameStatus !== 'playing'}
      >
        {value && (
          <span 
            className={`animate-scale-in ${
              value === 'X' ? 'text-primary' : 'text-accent'
            }`}
          >
            {value === 'X' ? equippedPieces.X.symbol : equippedPieces.O.symbol}
          </span>
        )}
      </button>
    );
  };

  const getGameStatusMessage = () => {
    if (winner) {
      return winner === 'draw' ? "It's a draw!" : `${winner} wins!`;
    }
    if (gameStatus === 'waiting') {
      return 'Finding opponent...';
    }
    return `${currentPlayer}'s turn`;
  };

  return (
    <div className="py-6 space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Trophy size={16} className="text-warning" />
            <span className="text-sm font-semibold">{stats.wins}</span>
          </div>
          <p className="text-xs text-textMuted">Wins</p>
        </div>
        <div className="card p-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Zap size={16} className="text-primary" />
            <span className="text-sm font-semibold">{stats.streak}</span>
          </div>
          <p className="text-xs text-textMuted">Streak</p>
        </div>
        <div className="card p-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-sm">⭐</span>
            <span className="text-sm font-semibold">{stats.elo}</span>
          </div>
          <p className="text-xs text-textMuted">ELO</p>
        </div>
      </div>

      {/* Game Status */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">{getGameStatusMessage()}</h2>
        {gameStatus === 'playing' && (
          <p className="text-textMuted">
            Playing as {currentPlayer === 'X' ? equippedPieces.X.symbol : equippedPieces.O.symbol}
          </p>
        )}
      </div>

      {/* Game Board */}
      <div className="flex justify-center">
        <div className="grid grid-cols-3 gap-2 p-4 card">
          {Array.from({ length: 9 }, (_, i) => renderCell(i))}
        </div>
      </div>

      {/* Equipped Pieces Display */}
      <div className="card p-4">
        <h3 className="text-sm font-semibold mb-3">Equipped Pieces</h3>
        <div className="flex justify-between">
          <div className="flex items-center gap-3">
            <div className={`nft-piece ${equippedPieces.X.rarity === 'legendary' ? 'border-nftLegendary' : 
              equippedPieces.X.rarity === 'epic' ? 'border-nftEpic' : 
              equippedPieces.X.rarity === 'rare' ? 'border-nftRare' : 'border-nftCommon'}`}>
              {equippedPieces.X.symbol}
            </div>
            <div>
              <p className="text-sm font-medium">{equippedPieces.X.name}</p>
              <p className="text-xs text-textMuted capitalize">{equippedPieces.X.rarity}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div>
              <p className="text-sm font-medium text-right">{equippedPieces.O.name}</p>
              <p className="text-xs text-textMuted text-right capitalize">{equippedPieces.O.rarity}</p>
            </div>
            <div className={`nft-piece ${equippedPieces.O.rarity === 'legendary' ? 'border-nftLegendary' : 
              equippedPieces.O.rarity === 'epic' ? 'border-nftEpic' : 
              equippedPieces.O.rarity === 'rare' ? 'border-nftRare' : 'border-nftCommon'}`}>
              {equippedPieces.O.symbol}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {winner || gameStatus === 'ended' ? (
          <button 
            onClick={resetGame}
            className="w-full btn-primary"
          >
            Play Again
          </button>
        ) : gameStatus === 'waiting' ? (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-warning/10 border border-warning/20 rounded-md">
              <div className="w-2 h-2 bg-warning rounded-full animate-pulse"></div>
              <span className="text-sm text-warning">Searching for opponent...</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-secondary flex items-center justify-center gap-2">
              <Users size={16} />
              Challenge Friend
            </button>
            <button 
              onClick={resetGame}
              className="btn-primary"
            >
              New Game
            </button>
          </div>
        )}
      </div>

      {/* Win Animation */}
      {winner && winner !== 'draw' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface border border-border rounded-lg p-6 text-center animate-scale-in">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-bold mb-2">{winner} Wins!</h3>
            <p className="text-textMuted mb-4">+0.005 tokens earned</p>
            <button 
              onClick={() => setWinningLine(null)}
              className="btn-primary"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameBoard;