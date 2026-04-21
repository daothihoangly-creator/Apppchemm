import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Gamepad2, Sparkles } from 'lucide-react';

const GAMES = [
  { 
    title: 'Ô chữ Hóa học', 
    emoji: '🧩', 
    color: 'from-purple-400 to-indigo-500',
    borderColor: 'border-purple-200',
    bgColor: 'from-purple-50 to-indigo-50',
    src: 'https://www.educaplay.com/game/28686643-o_ch_hoa_h_c.html',
    desc: 'Giải ô chữ với các thuật ngữ hóa học thú vị!'
  },
  { 
    title: 'Thông điệp bí ẩn', 
    emoji: '🔮', 
    color: 'from-teal-400 to-cyan-500',
    borderColor: 'border-teal-200',
    bgColor: 'from-teal-50 to-cyan-50',
    src: 'https://www.educaplay.com/game/28695714-thong_i_p_bi_n.html',
    desc: 'Khám phá thông điệp ẩn giấu trong kiến thức hóa học!'
  },
  { 
    title: 'Chữ về tào', 
    emoji: '🎯', 
    color: 'from-amber-400 to-orange-500',
    borderColor: 'border-amber-200',
    bgColor: 'from-amber-50 to-orange-50',
    src: 'https://www.educaplay.com/game/28696198-ch_v_t_rao.html',
    desc: 'Trò chơi ghép chữ vui nhộn!'
  },
  { 
    title: 'Nhóm nguyên tố', 
    emoji: '⚛️', 
    color: 'from-pink-400 to-rose-500',
    borderColor: 'border-pink-200',
    bgColor: 'from-pink-50 to-rose-50',
    src: 'https://www.educaplay.com/game/28696686-chemistry_element_groups.html',
    desc: 'Phân loại các nguyên tố theo nhóm!'
  },
  { 
    title: 'Tìm từ khóa', 
    emoji: '🔍', 
    color: 'from-blue-400 to-sky-500',
    borderColor: 'border-blue-200',
    bgColor: 'from-blue-50 to-sky-50',
    src: 'https://www.educaplay.com/game/28697914-tim_t_khoa.html',
    desc: 'Tìm các từ khóa hóa học ẩn giấu!'
  },
];

export default function GameView() {
  const [expandedGame, setExpandedGame] = useState<number | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 p-8 rounded-3xl text-white shadow-xl shadow-orange-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="absolute top-4 right-8 text-5xl opacity-20 animate-float">🎮</div>
        <div className="absolute bottom-4 right-24 text-3xl opacity-15 animate-wiggle">🎯</div>
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <span className="text-3xl">🎮</span> Trò chơi Hóa học
          </h1>
          <p className="text-orange-100 mt-2 flex items-center gap-2">
            <Sparkles size={16} className="text-yellow-300" />
            Vừa chơi vừa học - Hóa học chưa bao giờ vui đến thế!
          </p>
        </div>
      </div>
      
      {/* Game Cards */}
      <div className="space-y-4">
        {GAMES.map((game, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            className={`bg-gradient-to-r ${game.bgColor} rounded-2xl border-2 ${game.borderColor} overflow-hidden shadow-sm hover:shadow-md transition-all`}
          >
            <button
              onClick={() => setExpandedGame(expandedGame === idx ? null : idx)}
              className="w-full p-5 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${game.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg`}>
                  {game.emoji}
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-slate-800">{game.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{game.desc}</p>
                </div>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${expandedGame === idx ? 'bg-white shadow-md rotate-180' : 'bg-white/50'}`}>
                <ChevronDown size={20} className="text-slate-500" />
              </div>
            </button>

            {expandedGame === idx && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="px-5 pb-5"
              >
                <div className="bg-white rounded-2xl shadow-inner overflow-hidden">
                  <iframe 
                    allow="fullscreen; autoplay; allow-top-navigation-by-user-activation" 
                    allowFullScreen 
                    width="100%" 
                    height="650" 
                    frameBorder="0" 
                    src={game.src}
                    title={game.title}
                    className="rounded-2xl"
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
