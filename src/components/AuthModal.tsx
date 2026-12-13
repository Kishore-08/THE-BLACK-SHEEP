import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: { fullName: string; email: string } | null;
  onLoginSuccess: (user: any) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout,
}) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('customer@example.com');
  const [password, setPassword] = useState('password123');
  const [fullName, setFullName] = useState('Aarav Sharma');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const payload = isRegister ? { email, password, fullName } : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      onLoginSuccess(data.user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200 p-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-stone-400 hover:text-stone-700"
        >
          <X className="w-5 h-5" />
        </button>

        {currentUser ? (
          <div className="space-y-4 text-center py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">{currentUser.fullName}</h3>
              <p className="text-xs font-mono text-stone-500">{currentUser.email}</p>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl text-xs font-mono text-stone-600 border border-stone-200">
              JWT session active. All orders link to your customer profile and Shiprocket delivery address.
            </div>
            <button
              onClick={onLogout}
              className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h2 className="font-serif text-xl font-bold text-stone-900">
                {isRegister ? 'Create Customer Account' : 'Customer Sign In'}
              </h2>
              <p className="text-xs font-mono text-stone-500">
                JWT Authentication • Medusa Commerce Engine
              </p>
            </div>

            {error && (
              <div className="p-2.5 bg-red-50 text-red-700 border border-red-200 rounded text-xs font-mono">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              {isRegister && (
                <div>
                  <label className="block text-stone-600 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                  />
                </div>
              )}

              <div>
                <label className="block text-stone-600 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg font-semibold text-xs transition-all disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : (isRegister ? 'Register Account' : 'Sign In')}
              </button>
            </form>

            <div className="text-center pt-2 border-t border-stone-100 text-xs">
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-stone-600 hover:text-stone-900 underline font-mono text-[11px]"
              >
                {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
