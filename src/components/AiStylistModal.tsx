import React, { useState } from 'react';
import { Product } from '../types/index.ts';
import { X, Sparkles, Send, ArrowRight, ShoppingBag, Lightbulb, Check, Bot } from 'lucide-react';

interface AiStylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

export const AiStylistModal: React.FC<AiStylistModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onAddToCart,
}) => {
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState<{
    query: string;
    message: string;
    stylingTip: string;
    suggestedOccasion?: string;
    products: Product[];
  }[]>([
    {
      query: 'Find me the best oversized streetwear tee',
      message: 'Here are our top drop-shoulder oversized tees. The acid-wash mineral treatment gives an authentic vintage streetwear drape with structured collar ribbing.',
      stylingTip: 'Pair oversized silhouettes with our tactical cargos or raw selvedge denim for the quintessential high-street look.',
      suggestedOccasion: 'Streetwear',
      products: [],
    },
  ]);

  if (!isOpen) return null;

  const handleSend = async (q: string) => {
    if (!q.trim() || loading) return;
    const queryText = q.trim();
    setInputQuery('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText }),
      });
      const data = await res.json();
      setConversation(prev => [
        ...prev,
        {
          query: queryText,
          message: data.message,
          stylingTip: data.stylingTip,
          suggestedOccasion: data.suggestedOccasion,
          products: data.products || [],
        },
      ]);
    } catch (err) {
      console.error('AI Stylist error:', err);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Find me an oversized black tee under ₹1000',
    'Suggest an outfit for a weekend rooftop party',
    'What pants go best with heavy hoodies?',
    'Show me menswear with 50%+ discount',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-stone-100">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-stone-800 flex items-center justify-between bg-stone-950/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-stone-950 shadow-md">
              <Sparkles className="w-5 h-5 fill-stone-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-black text-lg text-white">AI Fashion Stylist</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Gemini Flash 3.8
                </span>
              </div>
              <p className="text-xs text-stone-400">Natural language menswear search, outfit combos & style advice</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {conversation.map((item, idx) => (
            <div key={idx} className="space-y-4">
              
              {/* User Prompt */}
              {item.query && (
                <div className="flex justify-end">
                  <div className="max-w-md bg-stone-800 text-stone-100 rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs sm:text-sm border border-stone-700">
                    {item.query}
                  </div>
                </div>
              )}

              {/* AI Response Card */}
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 mt-1">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="p-4 bg-stone-950/80 rounded-2xl rounded-tl-sm border border-stone-800 space-y-2">
                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-light">
                      {item.message}
                    </p>

                    {item.stylingTip && (
                      <div className="flex items-start gap-2 p-2.5 bg-amber-950/40 rounded-xl border border-amber-800/40 text-xs text-amber-300">
                        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-semibold text-amber-200">Pro Styling Tip: </strong>
                          {item.stylingTip}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Matched Product Cards Carousel */}
                  {item.products && item.products.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {item.products.map(prod => (
                        <div
                          key={prod.id}
                          className="flex gap-3 p-3 bg-stone-950 rounded-xl border border-stone-800 hover:border-amber-500/50 transition-all group"
                        >
                          <img
                            src={prod.images[0]}
                            alt={prod.title}
                            className="w-16 h-20 object-cover rounded-lg bg-stone-800 shrink-0"
                          />
                          <div className="flex-1 flex flex-col justify-between text-xs">
                            <div>
                              <span className="text-[10px] font-mono text-amber-400 font-semibold">{prod.categoryName}</span>
                              <h5 className="font-serif font-bold text-white group-hover:text-amber-300 line-clamp-1">{prod.title}</h5>
                              <div className="flex items-baseline gap-2 font-mono mt-1">
                                <span className="font-black text-amber-400">₹{prod.price}</span>
                                <span className="text-stone-500 line-through text-[10px]">₹{prod.mrp}</span>
                                <span className="text-emerald-400 text-[10px]">{prod.discountPercentage}% OFF</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 pt-2">
                              <button
                                onClick={() => {
                                  onSelectProduct(prod);
                                  onClose();
                                }}
                                className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] rounded"
                              >
                                View
                              </button>
                              <button
                                onClick={() => onAddToCart(prod)}
                                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[11px] rounded flex items-center gap-1"
                              >
                                <ShoppingBag className="w-3 h-3" />
                                <span>Bag</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>

            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-xs text-stone-400 font-mono animate-pulse">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Analyzing menswear catalog & crafting your look...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts Strip */}
        <div className="px-4 py-2 border-t border-stone-800 bg-stone-950 flex gap-2 overflow-x-auto text-xs no-scrollbar">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 whitespace-nowrap text-[11px] transition-colors border border-stone-700"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputQuery);
          }}
          className="p-4 border-t border-stone-800 bg-stone-950 flex gap-3"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask AI: 'Outfit for clubbing', 'Acid wash tee under ₹1000'..."
            className="flex-1 px-4 py-3 bg-stone-900 border border-stone-700 rounded-xl text-xs sm:text-sm text-white placeholder:text-stone-500 outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || loading}
            className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-40 flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </form>

      </div>
    </div>
  );
};
