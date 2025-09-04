'use client';

import { useState } from 'react';
import { AdVariation } from '../types';
import { Heart, Eye, Share2, TrendingUp, Copy, Check } from 'lucide-react';

interface AdCardProps {
  variation: AdVariation;
  variant?: 'generated' | 'posted' | 'performance';
  onPost?: (variationId: string) => void;
  isPosting?: boolean;
}

export function AdCard({ variation, variant = 'generated', onPost, isPosting }: AdCardProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <div className="card animate-slide-up">
      {/* Image */}
      <div className="relative mb-4">
        <img
          src={variation.imageURL}
          alt="Ad variation"
          className="w-full aspect-square object-cover rounded-lg"
        />
        {variant === 'posted' && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Posted
          </div>
        )}
        {variant === 'performance' && variation.metrics.views > 0 && (
          <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {formatNumber(variation.metrics.views)}
          </div>
        )}
      </div>

      {/* Ad Copy */}
      <div className="mb-4">
        <div className="flex items-start justify-between gap-2">
          <p className="text-textPrimary leading-relaxed flex-1">
            {variation.adCopy}
          </p>
          <button
            onClick={() => copyToClipboard(variation.adCopy)}
            className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors"
            title="Copy ad copy"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4 text-textSecondary" />
            )}
          </button>
        </div>
      </div>

      {/* Metrics (for performance variant) */}
      {variant === 'performance' && (
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="metric-card">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Eye className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-textSecondary">Views</span>
            </div>
            <div className="font-semibold text-textPrimary">
              {formatNumber(variation.metrics.views)}
            </div>
          </div>
          <div className="metric-card">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-xs text-textSecondary">Likes</span>
            </div>
            <div className="font-semibold text-textPrimary">
              {formatNumber(variation.metrics.likes)}
            </div>
          </div>
          <div className="metric-card">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Share2 className="w-4 h-4 text-green-400" />
              <span className="text-xs text-textSecondary">Shares</span>
            </div>
            <div className="font-semibold text-textPrimary">
              {formatNumber(variation.metrics.shares)}
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      {variant === 'generated' && onPost && (
        <button
          onClick={() => onPost(variation.variationId)}
          disabled={isPosting}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPosting ? 'Posting...' : 'Post to Social'}
        </button>
      )}

      {variant === 'posted' && variation.platform && (
        <div className="text-sm text-textSecondary">
          Posted to {variation.platform === 'tiktok' ? 'TikTok' : 'Instagram'}
          {variation.postedAt && (
            <span className="block mt-1">
              {new Date(variation.postedAt).toLocaleDateString()}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
