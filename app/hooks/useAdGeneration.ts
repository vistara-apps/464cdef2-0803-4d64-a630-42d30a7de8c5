'use client';

import { useState } from 'react';
import { GenerationRequest, AdVariation } from '../types';
import { generateAdCopy, generateImagePrompt, generateProductImage } from '../utils/ai';
import { generateId } from '../utils/storage';

export function useAdGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateAds = async (request: GenerationRequest): Promise<AdVariation[]> => {
    setIsGenerating(true);
    setError(null);

    try {
      // Extract product description from image (mock implementation)
      const productDescription = request.prompt || 'Product from uploaded image';
      
      // Generate ad copy variations
      const adCopyVariations = await generateAdCopy(request.prompt || '', productDescription);
      
      // Generate image variations
      const variations: AdVariation[] = [];
      
      for (let i = 0; i < Math.min(request.variations, adCopyVariations.length); i++) {
        const imagePrompt = await generateImagePrompt(productDescription, `variation ${i + 1}`);
        const generatedImageURL = await generateProductImage(imagePrompt);
        
        const variation: AdVariation = {
          variationId: generateId(),
          campaignId: generateId(),
          adCopy: adCopyVariations[i],
          imageURL: generatedImageURL,
          metrics: {
            likes: 0,
            views: 0,
            shares: 0,
            timestamp: new Date(),
          },
          createdAt: new Date(),
        };
        
        variations.push(variation);
      }
      
      return variations;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate ad variations';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateAds,
    isGenerating,
    error,
  };
}
