import { Router } from 'express';
import { db } from '../db/store.ts';

export const productRouter = Router();

// GET /api/products
productRouter.get('/', (req, res) => {
  const { category, fit, occasion, minPrice, maxPrice, minDiscount, sort, search, dealOfDay } = req.query;

  let results = [...db.products];

  if (category) {
    results = results.filter(p => p.categoryId === category || p.categoryName.toLowerCase() === String(category).toLowerCase());
  }

  if (fit) {
    results = results.filter(p => p.fit.toLowerCase() === String(fit).toLowerCase());
  }

  if (occasion) {
    results = results.filter(p => p.occasion.toLowerCase() === String(occasion).toLowerCase());
  }

  if (minPrice) {
    results = results.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    results = results.filter(p => p.price <= Number(maxPrice));
  }

  if (minDiscount) {
    results = results.filter(p => p.discountPercentage >= Number(minDiscount));
  }

  if (dealOfDay === 'true') {
    results = results.filter(p => p.isDealOfTheDay);
  }

  if (search) {
    const q = String(search).toLowerCase();
    results = results.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.fit.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (sort === 'price_asc') {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    results.sort((a, b) => b.price - a.price);
  } else if (sort === 'discount_desc') {
    results.sort((a, b) => b.discountPercentage - a.discountPercentage);
  } else if (sort === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'newest') {
    results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return res.json({
    products: results,
    count: results.length,
    categories: [
      { id: 'cat_tees', name: 'Oversized T-Shirts', count: results.filter(p => p.categoryId === 'cat_tees').length },
      { id: 'cat_shirts', name: 'Casual Shirts', count: results.filter(p => p.categoryId === 'cat_shirts').length },
      { id: 'cat_hoodies', name: 'Hoodies & Sweatshirts', count: results.filter(p => p.categoryId === 'cat_hoodies').length },
      { id: 'cat_cargos', name: 'Cargo Pants & Chinos', count: results.filter(p => p.categoryId === 'cat_cargos').length },
      { id: 'cat_denim', name: 'Denim Jeans', count: results.filter(p => p.categoryId === 'cat_denim').length },
      { id: 'cat_jackets', name: 'Jackets & Shackets', count: results.filter(p => p.categoryId === 'cat_jackets').length },
    ],
  });
});

// GET /api/products/:idOrHandle
productRouter.get('/:idOrHandle', (req, res) => {
  const { idOrHandle } = req.params;
  const product = db.products.find(p => p.id === idOrHandle || p.handle === idOrHandle);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const reviews = db.reviews.filter(r => r.productId === product.id);
  const similarProducts = db.products
    .filter(p => p.id !== product.id && (p.categoryId === product.categoryId || p.fit === product.fit))
    .slice(0, 4);

  return res.json({
    product,
    reviews,
    similarProducts,
  });
});

// POST /api/products (Admin Add)
productRouter.post('/', (req, res) => {
  try {
    const newProduct = db.addProduct(req.body);
    return res.status(201).json({ product: newProduct });
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Failed to create product' });
  }
});

// PUT /api/products/:id (Admin Update)
productRouter.put('/:id', (req, res) => {
  const { id } = req.params;
  const updated = db.updateProduct(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Product not found' });
  }
  return res.json({ product: updated });
});

// DELETE /api/products/:id (Admin Delete)
productRouter.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteProduct(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Product not found' });
  }
  return res.json({ message: 'Product deleted successfully', id });
});

// POST /api/products/:id/reviews
productRouter.post('/:id/reviews', (req, res) => {
  const { id } = req.params;
  const { userName, rating, title, comment } = req.body;

  const product = db.products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const newReview = {
    id: `rev_${Date.now()}`,
    productId: product.id,
    userId: `usr_${Math.random().toString(36).substring(7)}`,
    userName: userName || 'Verified Buyer',
    rating: Number(rating) || 5,
    title: title || 'Great fit',
    comment: comment || '',
    verifiedPurchase: true,
    helpfulCount: 0,
    createdAt: new Date().toISOString(),
  };

  db.reviews.unshift(newReview);

  const productReviews = db.reviews.filter(r => r.productId === product.id);
  const avg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
  product.rating = Number(avg.toFixed(1));
  product.reviewCount = productReviews.length;

  return res.status(201).json({ review: newReview, product });
});
