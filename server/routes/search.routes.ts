import { Router } from 'express';
import { db } from '../db/store.ts';

export const searchRouter = Router();

// GET /api/search (Meilisearch simulation for menswear)
searchRouter.get('/', (req, res) => {
  const { q = '', category, minPrice, maxPrice, fit, occasion, minDiscount } = req.query;
  const queryStr = String(q).trim().toLowerCase();

  let hits = [...db.products];

  if (queryStr) {
    hits = hits.filter(p => {
      const matchTitle = p.title.toLowerCase().includes(queryStr);
      const matchDesc = p.description.toLowerCase().includes(queryStr);
      const matchTags = p.tags.some(t => t.toLowerCase().includes(queryStr));
      const matchFabric = p.fabric.toLowerCase().includes(queryStr);
      const matchFit = p.fit.toLowerCase().includes(queryStr);
      const matchCategory = p.categoryName.toLowerCase().includes(queryStr);
      return matchTitle || matchDesc || matchTags || matchFabric || matchFit || matchCategory;
    });
  }

  if (category) {
    hits = hits.filter(p => p.categoryId === category || p.categoryName.toLowerCase() === String(category).toLowerCase());
  }

  if (minPrice) {
    hits = hits.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    hits = hits.filter(p => p.price <= Number(maxPrice));
  }

  if (fit) {
    hits = hits.filter(p => p.fit.toLowerCase() === String(fit).toLowerCase());
  }

  if (occasion) {
    hits = hits.filter(p => p.occasion.toLowerCase() === String(occasion).toLowerCase());
  }

  if (minDiscount) {
    hits = hits.filter(p => p.discountPercentage >= Number(minDiscount));
  }

  // Calculate facets for Ajio/Myntra filters
  const facetDistribution = {
    categories: {} as Record<string, number>,
    fits: {} as Record<string, number>,
    occasions: {} as Record<string, number>,
    discountRanges: {
      under30: hits.filter(p => p.discountPercentage < 30).length,
      thirtyToFifty: hits.filter(p => p.discountPercentage >= 30 && p.discountPercentage < 50).length,
      fiftyPlus: hits.filter(p => p.discountPercentage >= 50).length,
    },
  };

  hits.forEach(p => {
    facetDistribution.categories[p.categoryName] = (facetDistribution.categories[p.categoryName] || 0) + 1;
    facetDistribution.fits[p.fit] = (facetDistribution.fits[p.fit] || 0) + 1;
    facetDistribution.occasions[p.occasion] = (facetDistribution.occasions[p.occasion] || 0) + 1;
  });

  return res.json({
    hits,
    query: q,
    processingTimeMs: Math.floor(2 + Math.random() * 5),
    limit: 20,
    estimatedTotalHits: hits.length,
    facetDistribution,
  });
});

// GET /api/search/suggestions
searchRouter.get('/suggestions', (req, res) => {
  const { q = '' } = req.query;
  const queryStr = String(q).trim().toLowerCase();

  if (!queryStr) {
    return res.json({
      popularSearches: ['Acid Wash Oversized Tee', 'Tactical Cargo Pants', 'Camp Collar Linen Shirt', 'Raw Selvedge Denim', 'Drop Shoulder Hoodie'],
      trendingCategories: ['Oversized T-Shirts', 'Cargo Pants & Chinos', 'Casual Shirts'],
    });
  }

  const suggestions = db.products
    .filter(p => p.title.toLowerCase().includes(queryStr) || p.tags.some(t => t.toLowerCase().includes(queryStr)))
    .slice(0, 5)
    .map(p => ({
      id: p.id,
      title: p.title,
      categoryName: p.categoryName,
      fit: p.fit,
      price: p.price,
      mrp: p.mrp,
      discountPercentage: p.discountPercentage,
      image: p.images[0],
    }));

  return res.json({ suggestions });
});
