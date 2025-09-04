import OpenAI from 'openai';

let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') {
      throw new Error('OpenAI client can only be used in browser environment');
    }
    
    const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OpenAI API key not found. Please set NEXT_PUBLIC_OPENROUTER_API_KEY or OPENAI_API_KEY environment variable.');
    }
    
    openai = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    });
  }
  return openai;
}

export async function generateAdCopy(prompt: string, productDescription: string): Promise<string[]> {
  try {
    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert ad copywriter specializing in social media ads. Generate compelling, short ad copy that drives engagement and conversions. Focus on pain points, benefits, and emotional triggers.`
        },
        {
          role: 'user',
          content: `Generate 3 different ad copy variations for this product: ${productDescription}. Additional context: ${prompt}. 

Requirements:
- Each variation should be 1-2 sentences max
- Include a clear call-to-action
- Use different emotional angles (urgency, social proof, benefit-focused)
- Format as a JSON array of strings`
        }
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No content generated');

    try {
      return JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      return content.split('\n').filter(line => line.trim()).slice(0, 3);
    }
  } catch (error) {
    console.error('Error generating ad copy:', error);
    return [
      "🔥 Don't miss out! This product is flying off the shelves. Get yours now!",
      "✨ Join thousands of happy customers who love this product. Order today!",
      "💡 The solution you've been waiting for. Limited time offer - act fast!"
    ];
  }
}

export async function generateImagePrompt(productDescription: string, style?: string): Promise<string> {
  try {
    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert at creating image generation prompts for advertising. Create detailed, specific prompts that will generate compelling product advertisement images.'
        },
        {
          role: 'user',
          content: `Create an image generation prompt for an advertisement featuring: ${productDescription}. Style preference: ${style || 'modern and clean'}. 

Requirements:
- Include lighting, composition, and mood details
- Specify advertising/marketing context
- Keep it under 200 characters
- Focus on making the product look appealing and professional`
        }
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    return response.choices[0]?.message?.content || `Professional product photo of ${productDescription}, studio lighting, clean background, advertising style, high quality, commercial photography`;
  } catch (error) {
    console.error('Error generating image prompt:', error);
    return `Professional product photo of ${productDescription}, studio lighting, clean background, advertising style, high quality, commercial photography`;
  }
}

// Mock image generation for demo (in production, integrate with DALL-E, Stable Diffusion, etc.)
export async function generateProductImage(prompt: string): Promise<string> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Return placeholder image URL (in production, this would be the generated image)
  const imageId = Math.floor(Math.random() * 1000);
  return `https://via.placeholder.com/400x400/2D3748/E2E8F0?text=Generated+Ad+${imageId}`;
}
