import React, { useState } from 'react';
import { X, Lock, Shield, ArrowRight, AlertCircle } from 'lucide-react';
import { TheBlackSheepLogo } from './TheBlackSheepLogo.tsx';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminAuthSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onAdminAuthSuccess,
}) => {
  const [email, setEmail] = useState('admin@blacksheep.in');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || data.user?.role !== 'admin') {
        throw new Error('Invalid administrator credentials or unauthorized role.');
      }
      onAdminAuthSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Administrator authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-stone-950 text-white rounded-3xl border border-stone-800 shadow-2xl p-6 sm:p-8 space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <TheBlackSheepLogo size="md" className="mx-auto" />
          <div className="flex items-center justify-center gap-1.5 pt-2">
            <Shield className="w-4 h-4 text-amber-500" />
            <h3 className="font-serif font-black text-xl text-white">Administrator Gateway</h3>
          </div>
          <p className="text-xs font-mono text-stone-400">
            Protected endpoint for store managers & inventory controllers
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-950/60 border border-red-800/60 text-red-300 rounded-xl text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4 text-xs font-mono">
          <div>
            <label className="block text-stone-400 mb-1">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-stone-900 border border-stone-800 rounded-xl text-white outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-stone-400 mb-1">Master Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-stone-900 border border-stone-800 rounded-xl text-white outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Lock className="w-4 h-4" />
            <span>{loading ? 'Verifying Credentials...' : 'Authenticate & Open Console'}</span>
          </button>
        </form>

        <div className="p-3 bg-stone-900/60 rounded-xl border border-stone-800/80 text-[11px] font-mono text-stone-500 text-center">
          Default Admin: <strong>admin@blacksheep.in</strong> • Pass: <strong>admin123</strong>
        </div>

      </div>
    </div>
  );
};
