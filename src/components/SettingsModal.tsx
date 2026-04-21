import React, { useState, useEffect } from 'react';
import { X, Key, Zap, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export const MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash', desc: 'Nhanh & thông minh', emoji: '⚡' },
  { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro', desc: 'Mạnh mẽ nhất', emoji: '🚀' },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', desc: 'Ổn định & tin cậy', emoji: '💎' }
];

export function getApiKey() {
  return localStorage.getItem('GEMINI_API_KEY') || '';
}

export function getSelectedModel() {
  return localStorage.getItem('GEMINI_MODEL') || 'gemini-3-flash-preview';
}

export default function SettingsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [apiKey, setApiKey] = useState(getApiKey());
  const [model, setModel] = useState(getSelectedModel());

  const handleSave = () => {
    localStorage.setItem('GEMINI_API_KEY', apiKey);
    localStorage.setItem('GEMINI_MODEL', model);
    onClose();
    window.location.reload();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        className="bg-white rounded-3xl p-7 w-full max-w-md shadow-2xl shadow-purple-500/10 border border-purple-100"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-extrabold flex items-center gap-2 text-slate-800">
            <span className="text-2xl">⚙️</span> Cấu hình AI
          </h2>
          {apiKey && (
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1.5 hover:bg-slate-100 rounded-lg transition-all">
              <X size={20}/>
            </button>
          )}
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>🔑</span> Gemini API Key
            </label>
            <input 
              type="password" 
              value={apiKey} 
              onChange={e => setApiKey(e.target.value)} 
              placeholder="Nhập API Key của em..." 
              className="w-full p-3.5 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-300 focus:border-purple-400 outline-none transition-all font-medium text-slate-700 placeholder:text-purple-300"
            />
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Key được lưu an toàn trên trình duyệt của em.{' '}
              <a href="https://aistudio.google.com/api-keys" target="_blank" rel="noreferrer" className="text-purple-600 font-bold hover:underline inline-flex items-center gap-1">
                Lấy key tại đây <ExternalLink size={11} />
              </a>
            </p>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>🤖</span> Chọn Model AI
            </label>
            <div className="space-y-2">
              {MODELS.map(m => (
                <button 
                  key={m.id} 
                  onClick={() => setModel(m.id)} 
                  className={`w-full text-left p-3.5 rounded-xl border-2 flex items-center gap-3 transition-all ${model === m.id ? 'border-purple-400 bg-purple-50 shadow-sm' : 'border-slate-200 hover:border-purple-200 hover:bg-purple-50/50'}`}
                >
                  <span className="text-xl">{m.emoji}</span>
                  <div>
                    <p className={`font-bold text-sm ${model === m.id ? 'text-purple-700' : 'text-slate-700'}`}>{m.name}</p>
                    <p className="text-xs text-slate-400">{m.desc}</p>
                  </div>
                  {model === m.id && (
                    <div className="ml-auto w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
          
          <button 
            onClick={handleSave} 
            disabled={!apiKey.trim()} 
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-extrabold py-3.5 rounded-xl hover:from-purple-600 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-300 transition-all mt-4 shadow-lg shadow-purple-500/20 hover:shadow-xl disabled:shadow-none flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            Lưu Cấu Hình
          </button>
        </div>
      </motion.div>
    </div>
  );
}
