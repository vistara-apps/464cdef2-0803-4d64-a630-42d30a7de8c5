'use client';

import { useState, useEffect } from 'react';
import { ImageUploadZone } from './components/ImageUploadZone';
import { AdCard } from './components/AdCard';
import { ProgressIndicator } from './components/ProgressIndicator';
import { SocialConnectButton } from './components/SocialConnectButton';
import { MetricStat } from './components/MetricStat';
import { useAdGeneration } from './hooks/useAdGeneration';
import { useSocialPosting } from './hooks/useSocialPosting';
import { AdVariation, SocialAccount } from './types';
import { Eye, Heart, Share2, Sparkles, BarChart3, Plus } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

type AppState = 'upload' | 'generating' | 'review' | 'posting' | 'dashboard';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('upload');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [prompt, setPrompt] = useState('');
  const [generatedVariations, setGeneratedVariations] = useState<AdVariation[]>([]);
  const [postedVariations, setPostedVariations] = useState<AdVariation[]>([]);
  const [connectedAccounts, setConnectedAccounts] = useState<SocialAccount[]>([]);
  
  const { generateAds, isGenerating, error } = useAdGeneration();
  const { postToSocial, isVariationPosting } = useSocialPosting();

  // Load posted variations from storage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ad-remix-variations');
      if (stored) {
        setPostedVariations(JSON.parse(stored));
      }
    }
  }, []);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
  };

  const handleGenerateAds = async () => {
    if (!selectedImage) return;

    setAppState('generating');
    
    try {
      const variations = await generateAds({
        imageFile: selectedImage,
        prompt,
        variations: 3,
      });
      
      setGeneratedVariations(variations);
      setAppState('review');
    } catch (err) {
      console.error('Generation failed:', err);
      setAppState('upload');
    }
  };

  const handlePostVariation = async (variationId: string) => {
    const variation = generatedVariations.find(v => v.variationId === variationId);
    if (!variation) return;

    // For demo, we'll post to TikTok (in production, user would choose)
    const platform = 'tiktok';
    
    try {
      const postedVariation = await postToSocial(variation, platform);
      setPostedVariations(prev => [...prev, postedVariation]);
      
      // Remove from generated variations
      setGeneratedVariations(prev => prev.filter(v => v.variationId !== variationId));
    } catch (err) {
      console.error('Posting failed:', err);
    }
  };

  const handleSocialConnect = (platform: 'tiktok' | 'instagram') => {
    const newAccount: SocialAccount = {
      platform,
      accountId: `${platform}_user_${Date.now()}`,
      accessToken: 'mock_token',
      isConnected: true,
    };
    
    setConnectedAccounts(prev => [...prev, newAccount]);
  };

  const isAccountConnected = (platform: 'tiktok' | 'instagram') => {
    return connectedAccounts.some(acc => acc.platform === platform && acc.isConnected);
  };

  const handleStartNew = () => {
    setSelectedImage(null);
    setPrompt('');
    setGeneratedVariations([]);
    setAppState('upload');
  };

  const getTotalMetrics = () => {
    return postedVariations.reduce(
      (acc, variation) => ({
        views: acc.views + variation.metrics.views,
        likes: acc.likes + variation.metrics.likes,
        shares: acc.shares + variation.metrics.shares,
      }),
      { views: 0, likes: 0, shares: 0 }
    );
  };

  const metrics = getTotalMetrics();

  return (
    <div className="min-h-screen bg-bg">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-textPrimary mb-2 flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-accent" />
            Ad Remix
          </h1>
          <p className="text-textSecondary">
            Spin AI-powered ad variations and auto-post them to your social
          </p>
          <div className="mt-4">
            <ConnectWallet />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setAppState('upload')}
            className={`px-4 py-2 rounded-lg transition-all ${
              appState === 'upload' || appState === 'generating' || appState === 'review'
                ? 'bg-accent text-white'
                : 'bg-surface text-textSecondary hover:text-textPrimary'
            }`}
          >
            Generate Ads
          </button>
          <button
            onClick={() => setAppState('dashboard')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              appState === 'dashboard'
                ? 'bg-accent text-white'
                : 'bg-surface text-textSecondary hover:text-textPrimary'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Dashboard ({postedVariations.length})
          </button>
        </div>

        {/* Main Content */}
        {appState === 'upload' && (
          <div className="space-y-8">
            {/* Social Connect Section */}
            <div className="card">
              <h2 className="text-xl font-semibold text-textPrimary mb-4">
                Connect Social Accounts
              </h2>
              <div className="space-y-4">
                <SocialConnectButton
                  variant="tiktok"
                  isConnected={isAccountConnected('tiktok')}
                  onConnect={handleSocialConnect}
                />
                <SocialConnectButton
                  variant="instagram"
                  isConnected={isAccountConnected('instagram')}
                  onConnect={handleSocialConnect}
                />
              </div>
            </div>

            {/* Upload Section */}
            <div className="card">
              <h2 className="text-xl font-semibold text-textPrimary mb-4">
                Upload Product Image
              </h2>
              <ImageUploadZone
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
              />
            </div>

            {/* Prompt Section */}
            {selectedImage && (
              <div className="card">
                <h2 className="text-xl font-semibold text-textPrimary mb-4">
                  Add Context (Optional)
                </h2>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your product, target audience, or specific angles you want to highlight..."
                  className="w-full h-32 bg-surface border border-white/20 rounded-lg px-4 py-3 text-textPrimary placeholder-textSecondary resize-none focus:border-accent focus:outline-none"
                />
                <button
                  onClick={handleGenerateAds}
                  disabled={!selectedImage}
                  className="btn-primary w-full mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Generate Ad Variations
                </button>
              </div>
            )}
          </div>
        )}

        {appState === 'generating' && (
          <ProgressIndicator variant="generating" />
        )}

        {appState === 'review' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-textPrimary mb-2">
                Your Ad Variations
              </h2>
              <p className="text-textSecondary">
                Review and select which ads to post to your social accounts
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {generatedVariations.map((variation) => (
                <AdCard
                  key={variation.variationId}
                  variation={variation}
                  variant="generated"
                  onPost={handlePostVariation}
                  isPosting={isVariationPosting(variation.variationId)}
                />
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={handleStartNew}
                className="btn-secondary flex items-center gap-2 mx-auto"
              >
                <Plus className="w-4 h-4" />
                Generate More Ads
              </button>
            </div>
          </div>
        )}

        {appState === 'dashboard' && (
          <div className="space-y-8">
            {/* Metrics Overview */}
            <div className="card">
              <h2 className="text-xl font-semibold text-textPrimary mb-6">
                Performance Overview
              </h2>
              <div className="grid grid-cols-3 gap-6">
                <MetricStat
                  variant="views"
                  value={metrics.views}
                  icon={Eye}
                  label="Total Views"
                  change={12}
                />
                <MetricStat
                  variant="likes"
                  value={metrics.likes}
                  icon={Heart}
                  label="Total Likes"
                  change={8}
                />
                <MetricStat
                  variant="shares"
                  value={metrics.shares}
                  icon={Share2}
                  label="Total Shares"
                  change={-2}
                />
              </div>
            </div>

            {/* Posted Ads */}
            <div>
              <h2 className="text-xl font-semibold text-textPrimary mb-6">
                Posted Ads
              </h2>
              {postedVariations.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {postedVariations.map((variation) => (
                    <AdCard
                      key={variation.variationId}
                      variation={variation}
                      variant="performance"
                    />
                  ))}
                </div>
              ) : (
                <div className="card text-center py-12">
                  <p className="text-textSecondary">
                    No ads posted yet. Generate and post some ads to see performance metrics!
                  </p>
                  <button
                    onClick={() => setAppState('upload')}
                    className="btn-primary mt-4"
                  >
                    Create Your First Ad
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
