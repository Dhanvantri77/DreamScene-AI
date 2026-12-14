import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const provider = process.env.VIDEO_GENERATION_ENDPOINT;
  const apiKey = process.env.VIDEO_GENERATION_API_KEY;
  if (!provider || !apiKey) {
    return res.status(503).json({
      code: 'GENERATION_PROVIDER_NOT_CONFIGURED',
      error: 'Video generation is not connected yet. Add a supported video provider endpoint and server-side API key to enable real generation.'
    });
  }
  return res.status(501).json({ code: 'PROVIDER_ADAPTER_PENDING', error: 'The selected provider adapter has not been implemented yet. No video has been generated.' });
}
