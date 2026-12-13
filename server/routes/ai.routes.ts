import { Router } from 'express';
import { db } from '../db/store.ts';

export const aiRouter = Router();

// POST /api/ai/stylist
aiRouter.post('/stylist', async (req, res) => {
  const { query = '' } = req.body;
  const q = String(query).trim();

  if (!q) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const catalogSummary = db.products.map(p => ({
    id: p.id,
    title: p.title,
    category: p.categoryName,
    fit: p.fit,
    mrp: p.mrp,
    price: p.price,
    discountPercentage: p.discountPercentage,
    occasion: p.occasion,
    fabric: p.fabric,
    tags: p.tags,
  }));

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.length > 10) {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI();
      const prompt = `You are "The Black Sheep AI Stylist", an expert menswear consultant for an edgy, luxury streetwear & smart-casual brand in India (competing with Myntra, Ajio Luxe, and Zara Men).
The customer is asking: "${q}"

Here is our current Men's catalog:
${JSON.stringify(catalogSummary, null, 2)}

Provide your response in JSON format matching this exact schema:
{
  "message": "Enthusiastic, stylish fashion advice and outfit breakdown explaining why these pieces work together.",
  "matchedProductIds": ["prod_id1", "prod_id2"],
  "stylingTip": "A sharp 1-2 sentence pro tip on how to style the look (e.g. footwear, accessories, layering).",
  "suggestedOccasion": "Streetwear | Casual | Partywear | Smart Casual | Vacation"
}
Only output valid JSON with no markdown backticks.`;

      const apiCall = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
      });

      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('AI timeout')), 3000));
      const response: any = await Promise.race([apiCall, timeoutPromise]);

      const text = response.text?.trim() || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      const matchedProducts = db.products.filter(p => parsed.matchedProductIds?.includes(p.id));

      return res.json({
        message: parsed.message,
        stylingTip: parsed.stylingTip,
        suggestedOccasion: parsed.suggestedOccasion,
        products: matchedProducts.length > 0 ? matchedProducts : db.products.slice(0, 3),
      });
    } catch (err) {
      console.warn('Gemini API call skipped or timed out, using instant intelligent matcher:', err);
    }
  }

  // Intelligent fallback matcher
  const queryLower = q.toLowerCase();
  let matched = db.products.filter(p => {
    const matchTitle = p.title.toLowerCase().includes(queryLower);
    const matchCat = p.categoryName.toLowerCase().includes(queryLower);
    const matchFit = p.fit.toLowerCase().includes(queryLower);
    const matchOccasion = p.occasion.toLowerCase().includes(queryLower);
    const matchTags = p.tags.some(t => queryLower.includes(t.toLowerCase()));
    const matchDesc = p.description.toLowerCase().includes(queryLower);
    return matchTitle || matchCat || matchFit || matchOccasion || matchTags || matchDesc;
  });

  if (queryLower.includes('under') || queryLower.includes('less than') || queryLower.includes('cheap') || queryLower.includes('budget')) {
    const priceMatch = queryLower.match(/\d+/);
    const maxP = priceMatch ? parseInt(priceMatch[0], 10) : 1000;
    matched = (matched.length > 0 ? matched : db.products).filter(p => p.price <= maxP);
  }

  if (queryLower.includes('discount') || queryLower.includes('sale') || queryLower.includes('offer')) {
    matched = (matched.length > 0 ? matched : db.products).filter(p => p.discountPercentage >= 50);
  }

  if (matched.length === 0) {
    matched = db.products.slice(0, 3);
  }

  return res.json({
    message: `Here are our top curated styles for "${q}". Each piece is tailored with The Black Sheep's signature drop-shoulder and relaxed men's drape.`,
    stylingTip: 'Pair oversized silhouettes with structured bottoms like our tactical cargos or raw selvedge denim for an elevated streetwear contrast.',
    suggestedOccasion: 'Streetwear',
    products: matched,
  });
});
