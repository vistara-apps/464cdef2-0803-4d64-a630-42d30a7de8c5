'use client';

import { useState } from 'react';
import { CheckCircle, ExternalLink } from 'lucide-react';

interface SocialConnectButtonProps {
  variant: 'tiktok' | 'instagram';
  isConnected?: boolean;
  onConnect: (platform: 'tiktok' | 'instagram') => void;
}

export function SocialConnectButton({ variant, isConnected, onConnect }: SocialConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  const config = {
    tiktok: {
      name: 'TikTok',
      color: 'bg-pink-500',
      hoverColor: 'hover:bg-pink-600',
      icon: '🎵',
    },
    instagram: {
      name: 'Instagram',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
      hoverColor: 'hover:from-purple-600 hover:to-pink-600',
      icon: '📷',
    },
  };

  const { name, color, hoverColor, icon } = config[variant];

  const handleConnect = async () => {
    if (isConnected) return;
    
    setIsConnecting(true);
    
    // Simulate OAuth flow
    setTimeout(() => {
      onConnect(variant);
      setIsConnecting(false);
    }, 1500);
  };

  if (isConnected) {
    return (
      <div className="flex items-center gap-3 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
        <div className="text-2xl">{icon}</div>
        <div className="flex-1">
          <div className="font-semibold text-green-400">{name} Connected</div>
          <div className="text-sm text-textSecondary">Ready to post ads</div>
        </div>
        <CheckCircle className="w-6 h-6 text-green-400" />
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className={`
        flex items-center gap-3 p-4 rounded-lg transition-all duration-200 w-full
        ${color} ${hoverColor} text-white
        ${isConnecting ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
      `}
    >
      <div className="text-2xl">{icon}</div>
      <div className="flex-1 text-left">
        <div className="font-semibold">
          {isConnecting ? `Connecting ${name}...` : `Connect ${name}`}
        </div>
        <div className="text-sm opacity-90">
          {isConnecting ? 'Authorizing access...' : 'Auto-post your ads'}
        </div>
      </div>
      <ExternalLink className="w-5 h-5 opacity-75" />
    </button>
  );
}
