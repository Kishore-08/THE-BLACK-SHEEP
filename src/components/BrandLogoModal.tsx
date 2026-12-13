import React, { useState, useRef } from 'react';
import { X, Upload, Check, Trash2, Sliders, Image, Sparkles } from 'lucide-react';

interface BrandLogoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogoUpdated: (newLogoUrl: string | null) => void;
  currentLogoUrl: string | null;
}

export const BrandLogoModal: React.FC<BrandLogoModalProps> = ({
  isOpen,
  onClose,
  onLogoUpdated,
  currentLogoUrl,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentLogoUrl);
  const [removeWhiteBg, setRemoveWhiteBg] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Process image on canvas to optionally remove white background cleanly
  const processImageTransparency = (imageSrc: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(imageSrc);
          return;
        }

        ctx.drawImage(img, 0, 0);

        if (removeWhiteBg) {
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;
          // Loop through pixels and make near-white / white transparent
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            // If pixel is very light/white (RGB > 240)
            if (r > 235 && g > 235 && b > 235) {
              data[i + 3] = 0; // Alpha to 0
            } else if (r > 215 && g > 215 && b > 215) {
              // Smooth feathering for anti-aliased border edges
              const factor = (255 - Math.max(r, g, b)) / 40;
              data[i + 3] = Math.floor(data[i + 3] * Math.max(0, factor));
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }

        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => resolve(imageSrc);
      img.src = imageSrc;
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveLogo = async () => {
    if (!previewUrl) return;
    setIsProcessing(true);
    try {
      const finalLogoUrl = removeWhiteBg
        ? await processImageTransparency(previewUrl)
        : previewUrl;

      // 1. Save to localStorage
      localStorage.setItem('blacksheep_brand_logo', finalLogoUrl);

      // 2. Save to server backend
      await fetch('/api/admin/brand-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logoData: finalLogoUrl }),
      }).catch((e) => console.warn('Could not persist to server:', e));

      // 3. Notify parent & dispatch global event
      onLogoUpdated(finalLogoUrl);
      window.dispatchEvent(new CustomEvent('brand-logo-updated', { detail: finalLogoUrl }));
      onClose();
    } catch (err) {
      console.error('Failed to save logo:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResetDefault = async () => {
    localStorage.removeItem('blacksheep_brand_logo');
    await fetch('/api/admin/brand-logo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ logoData: null }),
    }).catch(() => {});
    onLogoUpdated(null);
    window.dispatchEvent(new CustomEvent('brand-logo-updated', { detail: null }));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-stone-100 space-y-6">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <Image className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-black text-lg text-white">Upload Exact Brand Logo</h3>
              <p className="text-xs text-stone-400">Use your exact original brand image without any modification</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-stone-700 hover:border-amber-500/70 rounded-2xl p-6 text-center cursor-pointer transition-all bg-stone-950/60 hover:bg-stone-950 group"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/svg+xml, image/webp"
            className="hidden"
            onChange={handleFileChange}
          />
          <div className="w-12 h-12 rounded-full bg-stone-800 group-hover:bg-amber-500/20 text-stone-400 group-hover:text-amber-400 flex items-center justify-center mx-auto mb-3 transition-colors">
            <Upload className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-white mb-1">
            Click to select your exact logo file
          </p>
          <p className="text-xs text-stone-400">
            Supports PNG, SVG, JPG, WEBP • Max 20MB
          </p>
        </div>

        {/* Live Preview Area */}
        {previewUrl && (
          <div className="space-y-3 p-4 bg-stone-950 rounded-2xl border border-stone-800">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-stone-400 uppercase tracking-wider">Logo Preview</span>
              <span className="text-amber-400 font-bold">Live on Dark & Light</span>
            </div>

            {/* Checkerboard/dark background for transparency check */}
            <div className="flex items-center justify-center p-6 bg-stone-900 rounded-xl border border-stone-800 min-h-[140px]">
              <img
                src={previewUrl}
                alt="Brand Logo Preview"
                className="max-h-24 max-w-full object-contain filter drop-shadow-md"
              />
            </div>

            {/* Transparency Option */}
            <label className="flex items-center gap-3 p-3 bg-stone-900/60 rounded-xl cursor-pointer hover:bg-stone-900 transition-colors">
              <input
                type="checkbox"
                checked={removeWhiteBg}
                onChange={(e) => setRemoveWhiteBg(e.target.checked)}
                className="w-4 h-4 text-amber-500 focus:ring-amber-400 rounded bg-stone-800 border-stone-700"
              />
              <div className="text-xs">
                <span className="font-bold text-white block">Auto-remove white background</span>
                <span className="text-stone-400">Preserves original logo emblem while rendering cleanly on dark backgrounds</span>
              </div>
            </label>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          {currentLogoUrl ? (
            <button
              onClick={handleResetDefault}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-xl transition-colors border border-rose-900/40"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset to Default</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono text-stone-400 hover:text-white rounded-xl hover:bg-stone-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveLogo}
              disabled={!previewUrl || isProcessing}
              className="flex items-center gap-2 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg"
            >
              {isProcessing ? (
                <span>Applying...</span>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Apply Exact Logo</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
