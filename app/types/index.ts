export interface User {
  userId: string;
  connectedSocialAccounts: SocialAccount[];
  paymentHistory: PaymentRecord[];
  apiKeys: Record<string, string>;
}

export interface SocialAccount {
  platform: 'tiktok' | 'instagram';
  accountId: string;
  accessToken: string;
  isConnected: boolean;
}

export interface PaymentRecord {
  transactionId: string;
  amount: number;
  type: 'generation' | 'post';
  timestamp: Date;
}

export interface AdCampaign {
  campaignId: string;
  userId: string;
  inputImageURL: string;
  prompt?: string;
  generatedVariations: AdVariation[];
  createdAt: Date;
}

export interface AdVariation {
  variationId: string;
  campaignId: string;
  adCopy: string;
  imageURL: string;
  platform?: 'tiktok' | 'instagram';
  postID?: string;
  metrics: PerformanceMetrics;
  createdAt: Date;
  postedAt?: Date;
}

export interface PerformanceMetrics {
  likes: number;
  views: number;
  shares: number;
  timestamp: Date;
}

export interface GenerationRequest {
  imageFile: File;
  prompt?: string;
  variations: number;
}

export interface GenerationResponse {
  variations: {
    imageURL: string;
    adCopy: string;
  }[];
  campaignId: string;
}
