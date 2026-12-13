import React, { useState } from 'react';
import { X, Ruler, Check } from 'lucide-react';

interface SizeChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoryName?: string;
}

export const SizeChartModal: React.FC<SizeChartModalProps> = ({
  isOpen,
  onClose,
  categoryName = 'Oversized T-Shirts',
}) => {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  if (!isOpen) return null;

  const measurements = [
    { size: 'S', chestIn: '40', chestCm: '101.6', lengthIn: '28.5', lengthCm: '72.4', shoulderIn: '19.5', shoulderCm: '49.5' },
    { size: 'M', chestIn: '42', chestCm: '106.7', lengthIn: '29.5', lengthCm: '74.9', shoulderIn: '20.5', shoulderCm: '52.1' },
    { size: 'L', chestIn: '44', chestCm: '111.8', lengthIn: '30.5', lengthCm: '77.5', shoulderIn: '21.5', shoulderCm: '54.6' },
    { size: 'XL', chestIn: '46', chestCm: '116.8', lengthIn: '31.5', lengthCm: '80.0', shoulderIn: '22.5', shoulderCm: '57.1' },
    { size: 'XXL', chestIn: '48', chestCm: '121.9', lengthIn: '32.5', lengthCm: '82.5', shoulderIn: '23.5', shoulderCm: '59.7' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 p-6 space-y-4">
        
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-600" />
            <h3 className="font-serif text-lg font-bold text-stone-900">Men's Size Guide ({categoryName})</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-stone-400 hover:text-stone-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-stone-500 font-mono">Standard Indian Men's Sizing</span>
          <div className="flex bg-stone-100 p-0.5 rounded-lg text-xs font-mono">
            <button
              onClick={() => setUnit('in')}
              className={`px-3 py-1 rounded-md font-bold transition-all ${unit === 'in' ? 'bg-stone-900 text-white shadow' : 'text-stone-600'}`}
            >
              Inches
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 rounded-md font-bold transition-all ${unit === 'cm' ? 'bg-stone-900 text-white shadow' : 'text-stone-600'}`}
            >
              CM
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-stone-200 rounded-xl">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-stone-100 text-stone-600 uppercase text-[10px]">
              <tr>
                <th className="p-2.5">Size</th>
                <th className="p-2.5">Chest ({unit})</th>
                <th className="p-2.5">Front Length ({unit})</th>
                <th className="p-2.5">Shoulder ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-stone-800">
              {measurements.map(m => (
                <tr key={m.size} className="hover:bg-stone-50">
                  <td className="p-2.5 font-bold text-stone-900">{m.size}</td>
                  <td className="p-2.5">{unit === 'in' ? m.chestIn : m.chestCm}</td>
                  <td className="p-2.5">{unit === 'in' ? m.lengthIn : m.lengthCm}</td>
                  <td className="p-2.5">{unit === 'in' ? m.shoulderIn : m.shoulderCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fit Recommendation Note */}
        <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
          <strong className="block font-semibold">The Black Sheep Fit Guide:</strong>
          <p className="text-[11px] leading-relaxed">
            Our Oversized styles have built-in drop-shoulders and a 2-3 inch relaxed chest ease. Order your true size for the intended streetwear drape, or size down for a standard regular fit.
          </p>
        </div>

      </div>
    </div>
  );
};
