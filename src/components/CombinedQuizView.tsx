import React, { useState, useMemo } from 'react';
import { chemistryData } from '../data/chemistryData';
import { CheckCircle, XCircle, Brain, RotateCcw, Loader2, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { analyzeWrongAnswer } from '../services/geminiService';

interface CombinedQuizViewProps {
  topicProgress: Record<string, { completed: boolean; score: number }>;
}

export default function CombinedQuizView({ topicProgress }: CombinedQuizViewProps) {
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizAnalysis, setQuizAnalysis] = useState<string>('');
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const mixedQuestions = useMemo(() => {
    const topics = chemistryData.filter(t => topicProgress[t.id]?.completed);
    const sortedTopics = [...topics].sort((a, b) => (topicProgress[a.id]?.score || 0) - (topicProgress[b.id]?.score || 0));
    const allQuestions = sortedTopics.flatMap(t => t.questions.map(q => ({ ...q, topicTitle: t.title, knowledge: t.knowledge })));
    return allQuestions.sort(() => Math.random() - 0.5).slice(0, 10);
  }, [topicProgress]);

  const score = useMemo(() => {
    return mixedQuestions.filter(q => userAnswers[q.id] === q.correctAnswer).length;
  }, [userAnswers, mixedQuestions]);

  const runAnalysis = async () => {
    setLoadingAnalysis(true);
    const wrongAnswers = mixedQuestions.filter(q => userAnswers[q.id] !== q.correctAnswer);
    let prompt = `Bạn là một gia sư Hóa học. Học sinh vừa hoàn thành bài tập tổng hợp và trả lời sai một số câu sau. Hãy phân tích các lỗi sai, đưa ra gợi ý ôn tập và chỉ rõ chủ đề hoặc kiến thức cần xem lại.\n\n`;
    wrongAnswers.forEach(q => {
        prompt += `Câu hỏi: "${q.text}"\nTrả lời của học sinh: "${userAnswers[q.id] || 'Chưa trả lời'}"\nĐáp án đúng: "${q.correctAnswer}"\nKiến thức thuộc chủ đề: "${q.topicTitle}"\n\n`;
    });
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });
    setQuizAnalysis(response.text || "Không thể tạo gợi ý lúc này.");
    setLoadingAnalysis(false);
  };

  if (mixedQuestions.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center p-12 glass-card rounded-3xl border border-purple-100">
        <span className="text-6xl block mb-4">📚</span>
        <h2 className="text-xl font-extrabold text-slate-800">Chưa có đủ dữ liệu</h2>
        <p className="text-slate-500 mt-2 font-medium">Hãy hoàn thành ít nhất một chủ đề để mở khóa bài tập tổng hợp!</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-purple-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.12),transparent_60%)]" />
        <div className="absolute top-4 right-8 text-5xl opacity-20 animate-float">🧠</div>
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <span>🧠</span> Bài tập tổng hợp
          </h1>
          <p className="text-purple-100 mt-2 flex items-center gap-2">
            <Sparkles size={16} className="text-yellow-300" />
            Ôn tập kiến thức từ tất cả chủ đề đã học
          </p>
        </div>
      </div>
      
      {!showFeedback ? (
        <div className="space-y-5">
          {mixedQuestions.map((q, idx) => (
            <motion.div key={q.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * idx }} className="glass-card p-6 rounded-2xl border border-purple-100/50 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">Câu {idx + 1}</span>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{q.topicTitle}</span>
              </div>
              <div className="font-bold mb-4 prose max-w-none text-slate-800">
                <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{q.text}</ReactMarkdown>
              </div>
              
              {(q.type === 'mcq' || q.type === 'true_false') && q.options?.map((opt, oIdx) => {
                const optVal = q.type === 'mcq' ? opt.charAt(0) : opt;
                const isSelected = userAnswers[q.id] === optVal;
                return (
                  <button key={oIdx} onClick={() => setUserAnswers(prev => ({ ...prev, [q.id]: optVal }))} className={`w-full text-left p-4 rounded-xl border-2 my-1.5 transition-all font-medium ${isSelected ? 'bg-purple-50 border-purple-400 shadow-sm' : 'border-slate-200 hover:border-purple-300 hover:bg-purple-50/50'}`}>
                    <div className="prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{opt}</ReactMarkdown></div>
                  </button>
                );
              })}

              {(q.type === 'short_answer' || q.type === 'essay') && (
                <textarea value={userAnswers[q.id] || ''} onChange={(e) => setUserAnswers(prev => ({ ...prev, [q.id]: e.target.value }))} placeholder="Nhập câu trả lời... ✍️" className="w-full p-4 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none transition-all min-h-[100px] resize-y text-slate-700 font-medium" />
              )}
            </motion.div>
          ))}
          <button onClick={() => setShowFeedback(true)} className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-purple-500/20 hover:from-purple-600 hover:to-indigo-700 transition-all flex items-center justify-center gap-2">
            <span className="text-xl">📤</span> Nộp bài
          </button>
        </div>
      ) : (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-8 rounded-3xl text-center space-y-6 border border-purple-100">
          <span className="text-6xl block animate-bounce-soft">{score >= mixedQuestions.length * 0.8 ? '🏆' : score >= mixedQuestions.length * 0.5 ? '👏' : '💪'}</span>
          <h2 className="text-3xl font-extrabold">
            Kết quả: <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">{score}/{mixedQuestions.length}</span>
          </h2>
          
          {!quizAnalysis && !loadingAnalysis && score < mixedQuestions.length && (
            <button onClick={runAnalysis} className="flex items-center gap-2 mx-auto bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-extrabold hover:from-purple-600 hover:to-indigo-700 shadow-lg transition-all">
              <span>🤖</span> Nhận gợi ý ôn tập từ AI
            </button>
          )}

          {loadingAnalysis && (
            <div className="flex items-center justify-center gap-2 text-purple-600">
              <Loader2 className="animate-spin" size={20} />
              <span className="font-bold">Đang phân tích...</span>
            </div>
          )}

          {quizAnalysis && (
            <div className="text-left bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-2xl border-2 border-purple-200 text-purple-900 prose prose-sm max-w-none">
              <h3 className="font-extrabold flex items-center gap-2"><span>🤖</span> Lời khuyên từ AI:</h3>
              <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{quizAnalysis}</ReactMarkdown>
            </div>
          )}

          <button onClick={() => window.location.reload()} className="flex items-center gap-2 mx-auto bg-slate-100 hover:bg-slate-200 px-6 py-3 rounded-xl font-extrabold transition-all">
            <RotateCcw size={18} /> Làm lại
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
