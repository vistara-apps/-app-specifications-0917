import React, { useState } from 'react';
import { Trophy, Medal, Award, Crown } from 'lucide-react';

const Leaderboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('weekly');

  const leaderboardData = {
    daily: [
      { rank: 1, username: 'CryptoKing', elo: 1842, wins: 15, losses: 2, winRate: 88, avatar: '👑' },
      { rank: 2, username: 'BlockchainBeast', elo: 1789, wins: 12, losses: 3, winRate: 80, avatar: '🔥' },
      { rank: 3, username: 'NFTNinja', elo: 1756, wins: 18, losses: 5, winRate: 78, avatar: '🥷' },
      { rank: 4, username: 'Web3Warrior', elo: 1723, wins: 14, losses: 4, winRate: 78, avatar: '⚔️' },
      { rank: 5, username: 'DegenGamer', elo: 1698, wins: 11, losses: 3, winRate: 79, avatar: '🎮' },
      { rank: 6, username: 'MetaMaster', elo: 1675, wins: 13, losses: 4, winRate: 76, avatar: '🎯' },
      { rank: 7, username: 'ChainChamp', elo: 1654, wins: 16, losses: 6, winRate: 73, avatar: '🏆' },
      { rank: 8, username: 'You', elo: 1632, wins: 9, losses: 3, winRate: 75, avatar: '🤖' },
    ],
    weekly: [
      { rank: 1, username: 'CryptoKing', elo: 1842, wins: 45, losses: 8, winRate: 85, avatar: '👑' },
      { rank: 2, username: 'BlockchainBeast', elo: 1789, wins: 38, losses: 9, winRate: 81, avatar: '🔥' },
      { rank: 3, username: 'NFTNinja', elo: 1756, wins: 42, losses: 12, winRate: 78, avatar: '🥷' },
      { rank: 4, username: 'Web3Warrior', elo: 1723, wins: 35, losses: 10, winRate: 78, avatar: '⚔️' },
      { rank: 5, username: 'DegenGamer', elo: 1698, wins: 33, losses: 9, winRate: 79, avatar: '🎮' },
      { rank: 6, username: 'MetaMaster', elo: 1675, wins: 31, losses: 11, winRate: 74, avatar: '🎯' },
      { rank: 7, username: 'ChainChamp', elo: 1654, wins: 29, losses: 13, winRate: 69, avatar: '🏆' },
      { rank: 8, username: 'You', elo: 1632, wins: 27, losses: 9, winRate: 75, avatar: '🤖' },
    ],
    allTime: [
      { rank: 1, username: 'CryptoKing', elo: 1842, wins: 234, losses: 56, winRate: 81, avatar: '👑' },
      { rank: 2, username: 'BlockchainBeast', elo: 1789, wins: 198, losses: 52, winRate: 79, avatar: '🔥' },
      { rank: 3, username: 'NFTNinja', elo: 1756, wins: 187, losses: 48, winRate: 80, avatar: '🥷' },
      { rank: 4, username: 'Web3Warrior', elo: 1723, wins: 165, losses: 45, winRate: 79, avatar: '⚔️' },
      { rank: 5, username: 'DegenGamer', elo: 1698, wins: 156, losses: 41, winRate: 79, avatar: '🎮' },
      { rank: 6, username: 'MetaMaster', elo: 1675, wins: 143, losses: 38, winRate: 79, avatar: '🎯' },
      { rank: 7, username: 'ChainChamp', elo: 1654, wins: 134, losses: 42, winRate: 76, avatar: '🏆' },
      { rank: 8, username: 'You', elo: 1632, wins: 98, losses: 27, winRate: 78, avatar: '🤖' },
    ]
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Crown size={20} className="text-nftLegendary" />;
      case 2: return <Trophy size={20} className="text-textMuted" />;
      case 3: return <Medal size={20} className="text-warning" />;
      default: return <span className="text-textMuted font-bold">#{rank}</span>;
    }
  };

  const getRankBackground = (rank) => {
    if (rank <= 3) return 'bg-gradient-to-r from-nftLegendary/10 to-transparent border-nftLegendary/20';
    return '';
  };

  const currentData = leaderboardData[selectedPeriod];
  const userRank = currentData.find(player => player.username === 'You');

  return (
    <div className="py-6 space-y-6">
      <h2 className="text-2xl font-bold">Leaderboard</h2>

      {/* Period Selector */}
      <div className="flex gap-2">
        {[
          { id: 'daily', label: 'Daily' },
          { id: 'weekly', label: 'Weekly' },
          { id: 'allTime', label: 'All Time' }
        ].map((period) => (
          <button
            key={period.id}
            onClick={() => setSelectedPeriod(period.id)}
            className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${
              selectedPeriod === period.id
                ? 'bg-primary text-white'
                : 'border border-border text-textMuted hover:text-text hover:bg-surfaceHover'
            }`}
          >
            {period.label}
          </button>
        ))}
      </div>

      {/* Your Rank Card */}
      {userRank && (
        <div className="card p-4 border-primary/20 bg-primary/5">
          <h3 className="text-sm font-semibold mb-3 text-primary">Your Ranking</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span>{userRank.avatar}</span>
              </div>
              <div>
                <p className="font-semibold">#{userRank.rank}</p>
                <p className="text-xs text-textMuted">{userRank.elo} ELO</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{userRank.winRate}% Win Rate</p>
              <p className="text-xs text-textMuted">{userRank.wins}W - {userRank.losses}L</p>
            </div>
          </div>
          {userRank.rank <= 10 && (
            <div className="mt-3 pt-3 border-t border-border">
              <button className="w-full btn-primary text-sm">
                Claim Weekly Rewards (0.5 tokens)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {currentData.slice(0, 3).map((player, index) => (
          <div key={player.rank} className={`card p-3 text-center ${index === 0 ? 'bg-nftLegendary/10 border-nftLegendary/20' : ''}`}>
            <div className="flex justify-center mb-2">
              {getRankIcon(player.rank)}
            </div>
            <div className="text-2xl mb-1">{player.avatar}</div>
            <p className="font-semibold text-sm truncate">{player.username}</p>
            <p className="text-xs text-textMuted">{player.elo} ELO</p>
            <p className="text-xs text-success">{player.winRate}%</p>
          </div>
        ))}
      </div>

      {/* Full Leaderboard */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold mb-3">Full Rankings</h3>
        {currentData.map((player) => (
          <div 
            key={player.rank} 
            className={`card p-4 ${getRankBackground(player.rank)} ${
              player.username === 'You' ? 'ring-2 ring-primary' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  {getRankIcon(player.rank)}
                </div>
                <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center">
                  <span>{player.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold">{player.username}</p>
                  <p className="text-xs text-textMuted">{player.elo} ELO</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{player.winRate}%</p>
                <p className="text-xs text-textMuted">{player.wins}W - {player.losses}L</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Season Info */}
      <div className="card p-4 text-center">
        <h3 className="font-semibold mb-2">Season 1 Championship</h3>
        <p className="text-sm text-textMuted mb-3">
          Top 10 players qualify for the $500 grand prize tournament
        </p>
        <div className="text-xs text-warning">
          Season ends in 12 days
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;