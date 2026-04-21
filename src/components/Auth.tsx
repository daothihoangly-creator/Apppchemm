import React, { useState } from 'react';
import { FlaskConical, UserRound, School, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export interface StudentInfo {
  name: string;
  className: string;
}

const STUDENT_INFO_KEY = 'chemedu_student_info';

export function getStudentInfo(): StudentInfo | null {
  const saved = localStorage.getItem(STUDENT_INFO_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  }
  return null;
}

export function saveStudentInfo(info: StudentInfo) {
  localStorage.setItem(STUDENT_INFO_KEY, JSON.stringify(info));
}

export function clearStudentInfo() {
  localStorage.removeItem(STUDENT_INFO_KEY);
}

interface AuthProps {
  onEnter: (info: StudentInfo) => void;
}

export default function Auth({ onEnter }: AuthProps) {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedName = name.trim();
    const trimmedClass = className.trim();
    if (!trimmedName) { setError('Vui lòng nhập họ tên của em.'); return; }
    if (!trimmedClass) { setError('Vui lòng nhập lớp của em.'); return; }
    const info: StudentInfo = { name: trimmedName, className: trimmedClass };
    saveStudentInfo(info);
    onEnter(info);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating chemistry decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-[10%] left-[8%] text-5xl opacity-20">⚗️</motion.div>
        <motion.div animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute top-[20%] right-[12%] text-6xl opacity-15">⚛️</motion.div>
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute bottom-[25%] left-[15%] text-4xl opacity-20">🧪</motion.div>
        <motion.div animate={{ y: [0, 18, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }} className="absolute bottom-[15%] right-[8%] text-5xl opacity-15">🔬</motion.div>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }} className="absolute top-[50%] left-[5%] text-3xl opacity-10">🧫</motion.div>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }} className="absolute top-[40%] right-[5%] text-4xl opacity-10">💊</motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-md w-full bg-white/85 backdrop-blur-xl rounded-3xl shadow-2xl shadow-purple-500/10 overflow-hidden border border-white/60 relative z-10"
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-700 p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.12),transparent_60%)]" />
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring', stiffness: 200 }} className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/15 mb-4 shadow-inner backdrop-blur-sm">
            <span className="text-4xl">🧪</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-3xl font-extrabold text-white mb-2 tracking-tight">ChemEdu</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-purple-100 flex items-center justify-center gap-1.5 font-medium">
            <Sparkles size={16} className="text-yellow-300" />
            Khám phá thế giới hóa học
            <Sparkles size={16} className="text-yellow-300" />
          </motion.p>
        </div>

        {/* Form */}
        <div className="p-8">
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-xl font-extrabold text-slate-800 mb-1 text-center">
            Chào mừng em đến lớp học! 👋
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-sm text-slate-500 mb-6 text-center font-medium">
            Nhập thông tin để bắt đầu học nào
          </motion.p>

          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 text-center border-2 border-red-200 font-bold">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Họ và tên</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg">👤</span>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full pl-11 pr-4 py-3.5 bg-purple-50/50 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-300 focus:border-purple-400 transition-all outline-none text-slate-800 placeholder:text-purple-300 font-medium" placeholder="Ví dụ: Nguyễn Văn A" autoFocus />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Lớp</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg">🏫</span>
                <input type="text" value={className} onChange={(e) => setClassName(e.target.value)} className="w-full pl-11 pr-4 py-3.5 bg-purple-50/50 border-2 border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-300 focus:border-purple-400 transition-all outline-none text-slate-800 placeholder:text-purple-300 font-medium" placeholder="Ví dụ: 8A1" />
              </div>
            </motion.div>

            <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-xl shadow-purple-500/25 transition-all flex items-center justify-center gap-2 mt-6">
              Vào học thôi! <ArrowRight size={20} />
            </motion.button>
          </form>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-xs text-slate-400 text-center mt-5 font-medium">
            🔒 Thông tin của em sẽ được lưu lại để dùng cho các lần học sau
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
