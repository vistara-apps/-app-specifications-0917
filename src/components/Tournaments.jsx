import React, { useState } from 'react';
import { Trophy, Users, Clock, DollarSign } from 'lucide-react';

const Tournaments = () => {
  const [selectedTournament, setSelectedTournament] = useState(null);

  const tournaments = [
    {
      id: 1,
      name: 'Daily Duel',
      status: 'active',
      participants: 23,
      maxParticipants: 32,
      prizePool: '$50',
      entryFee: '$5',
      timeRemaining: '2h 15m',
      bracket: Array.from({ length: 16 }, (_, i) => ({
        id: i + 1,
        player1: `Player${i * 2 + 1}`,
        player2: `Player${i * 2 + 2}`,
        winner: i < 8 ? `Player${i + 1}` : null,
        round: Math.floor(Math.log2(16 / (i + 1))) + 1
      }))
    },
    {
      id: 2,
      name: 'Weekend Warrior',
      status: 'upcoming',
      participants: 8,
      maxParticipants: 64,
      prizePool: '$200',
      entryFee: '$10',
      timeRemaining: '1d 6h',
      bracket: []
    },
    {
      id: 3,
      name: 'Pro League',
      status: 'upcoming',
      participants: 2,
      maxParticipants: 16,
      prizePool: '$100',
      entryFee: '$15',
      timeRemaining: '3d 12h',
      bracket: []
    }
  ];

  const myTournaments = [
    {
      id: 1,
      name: 'Daily Duel',
      status: 'active',
      round: 'Quarter Finals',
      nextMatch: '45 minutes'
    }
  ];

  if (selectedTournament) {
    const tournament = tournaments.find(t => t.id === selectedTournament);
    
    return (
      <div className="py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{tournament.name}</h2>
          <button 
            onClick={() => setSelectedTournament(null)}
            className="btn-secondary"
          >
            Back
          </button>
        </div>

        {/* Tournament Info */}
        <div className="card p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-textMuted">Prize Pool</span>
            <span className="font-bold text-success">{tournament.prizePool}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-textMuted">Entry Fee</span>
            <span className="font-bold">{tournament.entryFee}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-textMuted">Participants</span>
            <span className="font-bold">{tournament.participants}/{tournament.maxParticipants}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-textMuted">Time Remaining</span>
            <span className="font-bold text-warning">{tournament.timeRemaining}</span>
          </div>
        </div>

        {/* Bracket */}
        {tournament.bracket.length > 0 && (
          <div className="card p-4">
            <h3 className="font-semibold mb-4">Tournament Bracket</h3>
            <div className="space-y-2">
              {tournament.bracket.slice(0, 8).map((match) => (
                <div key={match.id} className="flex items-center justify-between p-3 bg-surface border border-border rounded">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">{match.player1}</span>
                    <span className="text-xs text-textMuted">vs</span>
                    <span className="text-sm font-medium">{match.player2}</span>
                  </div>
                  {match.winner && (
                    <span className="text-xs bg-success/10 border border-success/20 text-success px-2 py-1 rounded">
                      {match.winner} won
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <button className="w-full btn-primary">
          {tournament.status === 'active' ? 'Enter Tournament' : 'Join Waitlist'}
        </button>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      <h2 className="text-2xl font-bold">Tournaments</h2>

      {/* My Active Tournaments */}
      {myTournaments.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">My Tournaments</h3>
          {myTournaments.map((tournament) => (
            <div key={tournament.id} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold">{tournament.name}</h4>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 border border-primary/20 rounded text-xs text-primary">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                  {tournament.status}
                </span>
              </div>
              <div className="text-sm text-textMuted mb-3">
                Current Round: {tournament.round}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Next match in {tournament.nextMatch}</span>
                <button className="btn-primary text-xs px-4 py-2">
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Available Tournaments */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Available Tournaments</h3>
        {tournaments.map((tournament) => (
          <div key={tournament.id} className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold">{tournament.name}</h4>
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                tournament.status === 'active' 
                  ? 'bg-success/10 border border-success/20 text-success' 
                  : 'bg-warning/10 border border-warning/20 text-warning'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  tournament.status === 'active' ? 'bg-success animate-pulse' : 'bg-warning'
                }`}></span>
                {tournament.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <DollarSign size={16} className="text-success" />
                <span>{tournament.prizePool}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-primary" />
                <span>{tournament.participants}/{tournament.maxParticipants}</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-warning" />
                <span>{tournament.entryFee}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-textMuted" />
                <span>{tournament.timeRemaining}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedTournament(tournament.id)}
                className="btn-secondary flex-1"
              >
                View Bracket
              </button>
              <button className="btn-primary flex-1">
                Enter ({tournament.entryFee})
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3">Tournament Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-primary">3</div>
            <div className="text-xs text-textMuted">Entered</div>
          </div>
          <div>
            <div className="text-xl font-bold text-success">1</div>
            <div className="text-xs text-textMuted">Won</div>
          </div>
          <div>
            <div className="text-xl font-bold text-warning">$45</div>
            <div className="text-xs text-textMuted">Earned</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tournaments;