'use client';

import { Loader2, Sparkles, Upload } from 'lucide-react';

interface ProgressIndicatorProps {
  variant: 'generating' | 'posting';
  message?: string;
}

export function ProgressIndicator({ variant, message }: ProgressIndicatorProps) {
  const config = {
    generating: {
      icon: Sparkles,
      title: 'Generating Ad Variations',
      defaultMessage: 'Our AI is creating multiple ad variations for you...',
      bgColor: 'bg-primary/20',
      textColor: 'text-primary',
    },
    posting: {
      icon: Upload,
      title: 'Posting to Social Media',
      defaultMessage: 'Publishing your ads to your connected accounts...',
      bgColor: 'bg-accent/20',
      textColor: 'text-accent',
    },
  };

  const { icon: Icon, title, defaultMessage, bgColor, textColor } = config[variant];

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6">
      <div className={`${bgColor} rounded-full p-6 mb-6 animate-pulse`}>
        <div className="relative">
          <Icon className={`w-12 h-12 ${textColor}`} />
          <Loader2 className={`w-6 h-6 ${textColor} absolute -top-1 -right-1 animate-spin`} />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-textPrimary mb-2">
        {title}
      </h3>
      
      <p className="text-textSecondary text-center max-w-md">
        {message || defaultMessage}
      </p>
      
      <div className="mt-8 w-64">
        <div className="bg-surface rounded-full h-2 overflow-hidden">
          <div className={`h-full ${bgColor.replace('/20', '')} animate-pulse`} style={{
            width: '60%',
            animation: 'progress 2s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% { width: 20%; }
          50% { width: 80%; }
          100% { width: 20%; }
        }
      `}</style>
    </div>
  );
}
