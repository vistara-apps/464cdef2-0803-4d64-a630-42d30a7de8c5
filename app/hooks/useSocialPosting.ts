'use client';

import { useState } from 'react';
import { AdVariation } from '../types';
import { saveVariation } from '../utils/storage';

export function useSocialPosting() {
  const [isPosting, setIsPosting] = useState(false);
  const [postingIds, setPostingIds] = useState<Set<string>>(new Set());

  const postToSocial = async (variation: AdVariation, platform: 'tiktok' | 'instagram'): Promise<AdVariation> => {
    setIsPosting(true);
    setPostingIds(prev => new Set(prev).add(variation.variationId));

    try {
      // Simulate API call to social media platform
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful post
      const updatedVariation: AdVariation = {
        ...variation,
        platform,
        postID: `${platform}_${Date.now()}`,
        postedAt: new Date(),
        metrics: {
          ...variation.metrics,
          // Add some initial mock metrics
          views: Math.floor(Math.random() * 100) + 50,
          likes: Math.floor(Math.random() * 20) + 5,
          shares: Math.floor(Math.random() * 5) + 1,
        },
      };

      // Save to storage
      saveVariation(updatedVariation);
      
      return updatedVariation;
    } catch (err) {
      throw new Error(`Failed to post to ${platform}: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsPosting(false);
      setPostingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(variation.variationId);
        return newSet;
      });
    }
  };

  const isVariationPosting = (variationId: string) => {
    return postingIds.has(variationId);
  };

  return {
    postToSocial,
    isPosting,
    isVariationPosting,
  };
}
