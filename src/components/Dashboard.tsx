import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { chemistryData } from '../data/chemistryData';
import { BookOpen, CheckCircle, Award, Brain, ArrowRight, Star, Trophy, Sparkles } from 'lucide-react';

interface DashboardProps {
  onSelectTopic: (id: string) => void;
  topicProgress: Record<string, { completed: boolean; score: number }>;
  completedTopicIds: string[];
  studentName?: string;
}

const TOPIC_CONFIGS: Record<string, { emoji: string; color: string; bgGradient: string; iconBg: string; borderColor: string }> = {
  'topic-1': { emoji: '⚗️', color: 'text-purple-700', bgGradient: 'from-purple-50 to-indigo-50', iconBg: 'bg-gradient-to-br from-purple-400 to-indigo-500', borderColor: 'border-purple-200 hover:border-purple-300' },
  'topic-2': { emoji: '⚛️', color: 'text-teal-700', bgGradient: 'from-teal-50 to-cyan-50', iconBg: 'bg-gradient-to-br from-teal-400 to-cyan-500', borderColor: 'border-teal-200 hover:border-teal-300' },
  'topic-3': { emoji: '🧮', color: 'text-amber-700', bgGradient: 'from-amber-50 to-orange-50', iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500', borderColor: 'border-amber-200 hover:border-amber-300' },
  'topic-4': { emoji: '⚡', color: 'text-pink-700', bgGradient: 'from-pink-50 to-rose-50', iconBg: 'bg-gradient-to-br from-pink-400 to-rose-500', borderColor: 'border-pink-200 hover:border-pink-300' },
};

const DEFAULT_CONFIG = { emoji: '📚', color: 'text-blue-700', bgGradient: 'from-blue-50 to-sky-50', iconBg: 'bg-gradient-to-br from-blue-400 to-sky-500', borderColor: 'border-blue-200 hover:border-blue-300' };

export default function Dashboard({ onSelectTopic, topicProgress, completedTopicIds, studentName }: DashboardProps) {
  const totalTopics = chemistryData.length;
  const totalQuestions = chemistryData.reduce((acc, topic) => acc + topic.questions.length, 0);
  const progressPercent = totalTopics > 0 ? Math.round((completedTopicIds.length / totalTopics) * 100) : 0;
  
  const nextTopic = useMemo(() => {
    const uncompleted = chemistryData.filter(t => !completedTopicIds.includes(t.id));
    uncompleted.sort((a, b) => {
        const scoreA = topicProgress[a.id]?.score || 0;
        const scoreB = topicProgress[b.id]?.score || 0;
        return scoreA - scoreB;
    });
    return uncompleted[0];
  }, [completedTopicIds, topicProgress]);

  const firstName = studentName?.split(' ').pop() || 'bạn';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl shadow-purple-500/20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="absolute top-4 right-8 text-6xl opacity-20 animate-float">🧪</div>
        <div className="absolute bottom-4 right-28 text-4xl opacity-15 animate-float-reverse">⚗️</div>
        <div className="absolute top-6 right-52 text-3xl opacity-10 animate-float-delay">⚛️</div>
        
        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="text-2xl animate-wiggle inline-block">👋</span>
            <span className="text-purple-200 font-semibold">Xin chào!</span>
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            Chào mừng <span className="bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">{firstName}</span> đến lớp Hóa học!
          </h1>
          <p className="text-purple-100 text-lg flex items-center gap-2">
            <Sparkles size={18} className="text-yellow-300" />
            Khám phá và chinh phục kiến thức Hóa học ngay hôm nay
          </p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="stat-card-purple p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-default"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-400/30">
            <span className="text-2xl">📚</span>
          </div>
          <div>
            <p className="text-sm font-bold text-purple-500 uppercase tracking-wider">Chủ đề</p>
            <p className="text-3xl font-extrabold text-purple-800">{totalTopics}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="stat-card-teal p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-default"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-400/30">
            <span className="text-2xl">✏️</span>
          </div>
          <div>
            <p className="text-sm font-bold text-teal-500 uppercase tracking-wider">Câu hỏi</p>
            <p className="text-3xl font-extrabold text-teal-800">{totalQuestions}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="stat-card-orange p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-default"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-400/30">
            <span className="text-2xl">🏆</span>
          </div>
          <div>
            <p className="text-sm font-bold text-amber-600 uppercase tracking-wider">Tiến độ</p>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-extrabold text-amber-800">{progressPercent}%</p>
              {progressPercent === 100 && <span className="text-xl animate-bounce-soft">⭐</span>}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Suggested Topic */}
      {nextTopic && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative overflow-hidden bg-gradient-to-r from-teal-500 via-emerald-500 to-green-500 p-6 rounded-2xl text-white shadow-lg shadow-emerald-500/20"
        >
          <div className="absolute top-3 right-6 text-4xl opacity-20 animate-wiggle">🚀</div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Star size={18} className="text-yellow-300" />
                <h2 className="text-xl font-extrabold">Gợi ý học tiếp</h2>
              </div>
              <p className="text-emerald-50 text-sm">Cùng tiếp tục chinh phục chủ đề <span className="font-bold text-white">"{nextTopic.title}"</span> nhé!</p>
            </div>
            <button 
              onClick={() => onSelectTopic(nextTopic.id)}
              className="bg-white text-emerald-700 font-extrabold py-3 px-6 rounded-xl transition-all hover:bg-emerald-50 hover:scale-105 hover:shadow-lg shrink-0 flex items-center gap-2 shadow-md"
            >
              Học ngay <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      )}

      {/* Combined Quiz Button */}
      {completedTopicIds.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-violet-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-400/30">
              <span className="text-2xl">🧠</span>
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-slate-800">Bài tập tổng hợp</h2>
              <p className="text-sm text-slate-500">Ôn tập tất cả kiến thức đã học</p>
            </div>
          </div>
          <button 
            onClick={() => onSelectTopic('combined-quiz')}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all hover:scale-105 hover:shadow-lg shadow-md flex items-center gap-2"
          >
            Làm bài <ArrowRight size={16} />
          </button>
        </motion.div>
      )}

      {/* History & Improvement Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl font-extrabold text-slate-800 mb-4 flex items-center gap-2">
            <span>📊</span> Lịch sử luyện tập
          </h2>
          <div className="glass-card p-6 rounded-2xl shadow-sm divide-y divide-slate-100/80">
            {Object.keys(topicProgress).length === 0 ? (
              <div className="text-center py-6">
                <span className="text-4xl block mb-3">📝</span>
                <p className="text-slate-500 text-sm font-medium">Chưa có lịch sử học tập.</p>
                <p className="text-slate-400 text-xs mt-1">Bắt đầu học để xem tiến trình của em!</p>
              </div>
            ) : (
              Object.entries(topicProgress).map(([id, progress]) => {
                const topic = chemistryData.find(t => t.id === id);
                const config = TOPIC_CONFIGS[id] || DEFAULT_CONFIG;
                return (
                  <div key={id} className="py-3 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span>{config.emoji}</span>
                      <span className="font-bold text-slate-700">{topic?.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className="progress-bar-fun h-2 rounded-full transition-all"
                          style={{ width: `${progress.score}%` }}
                        />
                      </div>
                      <span className={`font-extrabold min-w-[3ch] text-right ${progress.score >= 80 ? 'text-green-600' : progress.score >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                        {progress.score}%
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-extrabold text-slate-800 mb-4 flex items-center gap-2">
            <span>💪</span> Cần cải thiện
          </h2>
          <div className="glass-card p-6 rounded-2xl shadow-sm space-y-3">
            {(() => {
              const needsImprovement = chemistryData.filter(t => topicProgress[t.id] && topicProgress[t.id].score < 70);
              return needsImprovement.length === 0 ? (
                <div className="text-center py-6">
                  <span className="text-4xl block mb-3 animate-bounce-soft">🌟</span>
                  <p className="text-slate-500 text-sm font-medium">Em đang làm rất tốt!</p>
                  <p className="text-slate-400 text-xs mt-1">Không có chủ đề nào cần cải thiện.</p>
                </div>
              ) : (
                needsImprovement.map(topic => {
                  const config = TOPIC_CONFIGS[topic.id] || DEFAULT_CONFIG;
                  return (
                    <div key={topic.id} className={`flex items-center justify-between p-3 bg-gradient-to-r ${config.bgGradient} rounded-xl border ${config.borderColor} transition-all`}>
                      <div className="flex items-center gap-2">
                        <span>{config.emoji}</span>
                        <span className="font-bold text-sm text-slate-700">{topic.title}</span>
                      </div>
                      <button 
                        onClick={() => onSelectTopic(topic.id)}
                        className="text-xs bg-white/80 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-white font-bold transition-all shadow-sm hover:shadow"
                      >
                        Học lại 📖
                      </button>
                    </div>
                  );
                })
              );
            })()}
          </div>
        </motion.div>
      </div>

      {/* Topic Selection */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 mb-6 flex items-center gap-2">
          <span>🔬</span> Chọn chủ đề để bắt đầu
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chemistryData.map((topic, index) => {
            const config = TOPIC_CONFIGS[topic.id] || DEFAULT_CONFIG;
            return (
              <motion.button
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectTopic(topic.id)}
                className={`bg-gradient-to-br ${config.bgGradient} p-6 rounded-2xl shadow-md border-2 ${config.borderColor} transition-all text-left group hover:shadow-xl relative overflow-hidden`}
              >
                {/* Decorative corner emoji */}
                <div className="absolute -top-1 -right-1 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                  {config.emoji}
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 ${config.iconBg} rounded-2xl flex items-center justify-center shadow-lg text-2xl group-hover:scale-110 transition-transform`}>
                    {config.emoji}
                  </div>
                  <div>
                    <h3 className={`font-extrabold text-lg ${config.color} transition-colors`}>{topic.title}</h3>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-500 bg-white/60 backdrop-blur-sm px-4 py-2.5 rounded-xl">
                  <span className="flex items-center gap-1.5">
                    <span>📖</span> {topic.knowledge.length} phần
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span>✏️</span> {topic.questions.length} câu
                  </span>
                </div>

                {topicProgress[topic.id] && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1.5 font-bold">
                      <span className="text-slate-500">Tiến độ</span>
                      <span className={`${topicProgress[topic.id].score >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                        {topicProgress[topic.id].score}% {topicProgress[topic.id].score >= 80 ? '⭐' : ''}
                      </span>
                    </div>
                    <div className="w-full bg-white/80 rounded-full h-2.5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${topicProgress[topic.id].score}%` }}
                        transition={{ delay: 0.3 + 0.1 * index, duration: 0.8 }}
                        className="progress-bar-fun h-2.5 rounded-full"
                      />
                    </div>
                  </div>
                )}

                {topicProgress[topic.id]?.completed && (
                  <div className="mt-3 flex items-center gap-1.5 text-green-600 text-xs font-bold">
                    <Trophy size={14} />
                    <span>Đã hoàn thành!</span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
