import { AdCampaign, AdVariation, User } from '../types';

// Local storage utility functions for demo purposes
// In production, this would connect to a real database

export const StorageKeys = {
  USER: 'ad-remix-user',
  CAMPAIGNS: 'ad-remix-campaigns',
  VARIATIONS: 'ad-remix-variations',
} as const;

export function getUser(): User | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(StorageKeys.USER);
  return stored ? JSON.parse(stored) : null;
}

export function saveUser(user: User): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(StorageKeys.USER, JSON.stringify(user));
}

export function getCampaigns(): AdCampaign[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(StorageKeys.CAMPAIGNS);
  return stored ? JSON.parse(stored) : [];
}

export function saveCampaign(campaign: AdCampaign): void {
  if (typeof window === 'undefined') return;
  const campaigns = getCampaigns();
  const existingIndex = campaigns.findIndex(c => c.campaignId === campaign.campaignId);
  
  if (existingIndex >= 0) {
    campaigns[existingIndex] = campaign;
  } else {
    campaigns.push(campaign);
  }
  
  localStorage.setItem(StorageKeys.CAMPAIGNS, JSON.stringify(campaigns));
}

export function getVariations(): AdVariation[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(StorageKeys.VARIATIONS);
  return stored ? JSON.parse(stored) : [];
}

export function saveVariation(variation: AdVariation): void {
  if (typeof window === 'undefined') return;
  const variations = getVariations();
  const existingIndex = variations.findIndex(v => v.variationId === variation.variationId);
  
  if (existingIndex >= 0) {
    variations[existingIndex] = variation;
  } else {
    variations.push(variation);
  }
  
  localStorage.setItem(StorageKeys.VARIATIONS, JSON.stringify(variations));
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}
