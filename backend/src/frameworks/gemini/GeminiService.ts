import { IGeminiService } from '../../adapters/interfaces/IGeminiService';
import { GeminiApiError } from '../../shared/errors/AppError';
import { getConfig } from '../../shared/config/Config';

export class GeminiService implements IGeminiService {
  private readonly config = getConfig();

  async generateResponse(
    prompt: string,
    history: Array<{ role: string; parts: Array<{ text: string }> }> = []
  ): Promise<string> {
    if (this.config.get('demoMode')) {
      return prompt.startsWith('You are an expert teacher')
        ? 'DEMO (scripted, not AI): Start by defining the idea in your own words. Identify what you already know, then break the question into smaller parts.'
        : 'DEMO (scripted, not AI): Try a small worked example or analogy, explain each step, and compare your result with the definition.';
    }
    const model = encodeURIComponent(this.config.get('geminiModel'));
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': this.config.get('geminiApiKey') },
        body: JSON.stringify({ contents: [...history, { role: 'user', parts: [{ text: prompt }] }] }),
        signal: AbortSignal.timeout(25000)
      });
      if (!response.ok) throw new GeminiApiError(`Gemini returned HTTP ${response.status}. Check model access, credentials and quota.`);
      const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }> };
      const result = data.candidates?.[0]?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join('')?.trim();
      if (!result) throw new GeminiApiError('Gemini returned no usable text.');
      return result.slice(0, 10000);
    } catch (error) {
      if (error instanceof GeminiApiError) throw error;
      throw new GeminiApiError('Gemini request failed or timed out.');
    }
  }
}
