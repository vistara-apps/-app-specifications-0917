import React, { useState } from 'react';
import { useGameContext } from '../context/GameContext';
import { Star, ShoppingBag } from 'lucide-react';

const Collection = () => {
  const { nftPieces, equippedPieces, equipPiece } = useGameContext();
  const [selectedType, setSelectedType] = useState('X');
  const [showStore, setShowStore] = useState(false);

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'legendary': return 'border-nftLegendary text-nftLegendary';
      case 'epic': return 'border-nftEpic text-nftEpic';
      case 'rare': return 'border-nftRare text-nftRare';
      default: return 'border-nftCommon text-nftCommon';
    }
  };

  const filteredPieces = nftPieces.filter(piece => piece.type === selectedType);

  const storePieces = [
    { id: 'flame-x', name: 'Flame X', type: 'X', symbol: '🔥', rarity: 'epic', price: '$8' },
    { id: 'crystal-o', name: 'Crystal O', type: 'O', symbol: '💎', rarity: 'legendary', price: '$15' },
    { id: 'lightning-x', name: 'Lightning X', type: 'X', symbol: '⚡', rarity: 'rare', price: '$5' },
    { id: 'star-o', name: 'Star O', type: 'O', symbol: '⭐', rarity: 'rare', price: '$5' },
    { id: 'crown-x', name: 'Crown X', type: 'X', symbol: '👑', rarity: 'legendary', price: '$12' },
    { id: 'gem-o', name: 'Gem O', type: 'O', symbol: '💠', rarity: 'epic', price: '$8' },
  ];

  if (showStore) {
    return (
      <div className="py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">NFT Store</h2>
          <button 
            onClick={() => setShowStore(false)}
            className="btn-secondary"
          >
            Back to Collection
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {storePieces.map((piece) => (
            <div key={piece.id} className="card p-4">
              <div className={`nft-piece w-full h-16 mb-3 ${getRarityColor(piece.rarity)}`}>
                {piece.symbol}
              </div>
              <h3 className="font-semibold text-sm mb-1">{piece.name}</h3>
              <p className="text-xs text-textMuted capitalize mb-2">{piece.rarity}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-primary">{piece.price}</span>
                <button className="px-3 py-1 bg-primary text-white text-xs rounded hover:opacity-90">
                  Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Collection</h2>
        <button 
          onClick={() => setShowStore(true)}
          className="btn-primary flex items-center gap-2"
        >
          <ShoppingBag size={16} />
          Store
        </button>
      </div>

      {/* Type Selector */}
      <div className="flex gap-2">
        {['X', 'O'].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${
              selectedType === type
                ? 'bg-primary text-white'
                : 'border border-border text-textMuted hover:text-text hover:bg-surfaceHover'
            }`}
          >
            {type} Pieces
          </button>
        ))}
      </div>

      {/* Currently Equipped */}
      <div className="card p-4">
        <h3 className="text-sm font-semibold mb-3">Currently Equipped</h3>
        <div className="flex items-center gap-3">
          <div className={`nft-piece ${getRarityColor(equippedPieces[selectedType].rarity)}`}>
            {equippedPieces[selectedType].symbol}
          </div>
          <div>
            <p className="font-medium">{equippedPieces[selectedType].name}</p>
            <p className="text-xs text-textMuted capitalize">{equippedPieces[selectedType].rarity}</p>
          </div>
          <div className="ml-auto">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-success/10 border border-success/20 rounded text-xs text-success">
              <span className="w-2 h-2 bg-success rounded-full"></span>
              Equipped
            </span>
          </div>
        </div>
      </div>

      {/* Collection Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">All {selectedType} Pieces</h3>
        <div className="grid grid-cols-2 gap-4">
          {filteredPieces.map((piece) => (
            <div key={piece.id} className="card p-4">
              <div className={`nft-piece w-full h-16 mb-3 ${getRarityColor(piece.rarity)}`}>
                {piece.symbol}
              </div>
              <h3 className="font-semibold text-sm mb-1">{piece.name}</h3>
              <div className="flex items-center gap-1 mb-2">
                <Star size={12} className={getRarityColor(piece.rarity).split(' ')[1]} />
                <span className="text-xs text-textMuted capitalize">{piece.rarity}</span>
              </div>
              {equippedPieces[selectedType].id === piece.id ? (
                <button className="w-full py-2 bg-success/10 border border-success/20 text-success text-xs rounded font-medium">
                  Equipped
                </button>
              ) : (
                <button 
                  onClick={() => equipPiece(piece.id)}
                  className="w-full py-2 border border-border text-text text-xs rounded font-medium hover:bg-surfaceHover"
                >
                  Equip
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;