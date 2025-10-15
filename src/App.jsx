import React, { useState } from 'react';
import Header from './components/Header';
import GameBoard from './components/GameBoard';
import Collection from './components/Collection';
import Tournaments from './components/Tournaments';
import Leaderboard from './components/Leaderboard';
import { GameProvider } from './context/GameContext';

function App() {
  const [activeTab, setActiveTab] = useState('play');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'play':
        return <GameBoard />;
      case 'collection':
        return <Collection />;
      case 'tournaments':
        return <Tournaments />;
      case 'leaderboard':
        return <Leaderboard />;
      default:
        return <GameBoard />;
    }
  };

  return (
    <GameProvider>
      <div className="min-h-screen bg-bg text-text">
        <Header />
        
        <main className="max-w-md mx-auto px-4 pb-20">
          {renderActiveTab()}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border">
          <div className="max-w-md mx-auto px-4 py-3">
            <div className="flex justify-around">
              {[
                { id: 'play', label: 'Play', icon: '🎮' },
                { id: 'collection', label: 'Collection', icon: '💎' },
                { id: 'tournaments', label: 'Tournaments', icon: '🏆' },
                { id: 'leaderboard', label: 'Leaderboard', icon: '📊' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center px-3 py-2 rounded-md transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                  }`}
                >
                  <span className="text-lg mb-1">{tab.icon}</span>
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </GameProvider>
  );
}

export default App;