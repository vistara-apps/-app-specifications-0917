import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Share2 } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-surface border-b border-border px-4 py-4">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">T³</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">TicTacChain</h1>
            <p className="text-xs text-textMuted">Web3 Tic-Tac-Toe</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surfaceHover rounded-md transition-colors">
            <Bell size={20} className="text-textMuted" />
          </button>
          <button className="p-2 hover:bg-surfaceHover rounded-md transition-colors">
            <Share2 size={20} className="text-textMuted" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;