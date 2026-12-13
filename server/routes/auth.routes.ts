import { Router } from 'express';
import { db } from '../db/store.ts';

export const authRouter = Router();

// In production, sign real JWT with jsonwebtoken. For portability and local run:
function generateToken(userId: string, role: string) {
  return Buffer.from(JSON.stringify({ userId, role, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString('base64');
}

export function parseToken(token?: string): { userId: string; role: string } | null {
  if (!token) return null;
  try {
    const raw = token.startsWith('Bearer ') ? token.slice(7) : token;
    const decoded = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
    if (decoded.exp && decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

// POST /api/auth/register
authRouter.post('/register', (req, res) => {
  const { email, password, fullName, phone } = req.body;
  if (!email || !password || !fullName) {
    return res.status(400).json({ error: 'Email, password, and fullName are required' });
  }

  const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'User with this email already exists' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    email,
    passwordHash: password, // In production hashed with bcrypt
    fullName,
    phone,
    role: 'customer' as const,
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);
  const token = generateToken(newUser.id, newUser.role);

  const { passwordHash, ...userWithoutPassword } = newUser;
  return res.status(201).json({
    token,
    user: userWithoutPassword,
  });
});

// POST /api/auth/login
authRouter.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = db.users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = generateToken(user.id, user.role);
  const { passwordHash, ...userWithoutPassword } = user;
  return res.json({
    token,
    user: userWithoutPassword,
  });
});

// GET /api/auth/me
authRouter.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  const decoded = parseToken(authHeader);
  if (!decoded) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const user = db.users.find(u => u.id === decoded.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { passwordHash, ...userWithoutPassword } = user;
  return res.json({ user: userWithoutPassword });
});
