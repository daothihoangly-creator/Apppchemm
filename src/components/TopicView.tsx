import React, { useState, useMemo } from 'react';
import { chemistryData } from '../data/chemistryData';
import { BookOpen, PenTool, CheckCircle, XCircle, HelpCircle, Loader2, Sparkles, Download, Trophy, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Question } from '../data/chemistryData';
import { analyzeWrongAnswer, generateEssayQuestion, checkEssayAnswerWithAI } from '../services/geminiService';

interface TopicViewProps {
  topicId: string;
  setTopicProgress: React.Dispatch<React.SetStateAction<Record<string, { completed: boolean; score: number }>>>;
}

const TOPIC_EMOJIS: Record<string, string> = {
  'topic-1': '⚗️', 'topic-2': '⚛️', 'topic-3': '🧮', 'topic-4': '⚡',
};

export default function TopicView({ topicId, setTopicProgress }: TopicViewProps) {
  const topic = chemistryData.find(t => t.id === topicId);
  const [activeTab, setActiveTab] = useState<'knowledge' | 'practice'>('knowledge');
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [aiAnalysis, setAiAnalysis] = useState<Record<string, string>>({});
  const [aiEvaluation, setAiEvaluation] = useState<Record<string, { isCorrect: boolean; feedback: string }>>({});
  const [loadingAI, setLoadingAI] = useState<Record<string, boolean>>({});
  const [loadingAIEval, setLoadingAIEval] = useState<Record<string, boolean>>({});
  const [currentStreak, setCurrentStreak] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [addedQuestions, setAddedQuestions] = useState<Question[]>([]);
  const [newQuestion, setNewQuestion] = useState<Question | null>(null);
  const [loadingNewQuestion, setLoadingNewQuestion] = useState(false);

  const incorrectQuestions = useMemo(() => {
    return topic.questions.filter(q => {
        const isCorrect = userAnswers[q.id] === q.correctAnswer || (q.type === 'short_answer' || q.type === 'essay');
        return !isCorrect;
    });
  }, [userAnswers, topic.questions]);

  if (!topic) return <div>Topic not found</div>;

  const topicEmoji = TOPIC_EMOJIS[topicId] || '📚';

  const exportToWord = () => {
    let content = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>${topic.title}</title></head><body>`;
    content += `<h1 style="color: #6c5ce7; text-align: center;">${topic.title}</h1>`;
    content += `<h2 style="color: #4834d4; border-bottom: 1px solid #a29bfe; padding-bottom: 5px;">I. Lý thuyết trọng tâm</h2>`;
    topic.knowledge.forEach(k => {
        content += `<h3>${k.section}</h3><ul>`;
        k.points.forEach(p => { content += `<li>${p}</li>`; });
        content += `</ul>`;
    });
    content += `<h2 style="color: #4834d4; border-bottom: 1px solid #a29bfe; padding-bottom: 5px; margin-top: 20px;">II. Bài tập vận dụng</h2>`;
    topic.questions.forEach((q, idx) => {
        content += `<p><b>Câu ${idx + 1}:</b> ${q.text}</p>`;
        if (q.options) {
            content += `<ul style="list-style-type: none; padding-left: 15px;">`;
            q.options.forEach(opt => { content += `<li>${opt}</li>`; });
            content += `</ul>`;
        }
        content += `<p style="color: #6c5ce7;"><i>Đáp án: ${q.correctAnswer}</i></p>`;
    });
    content += `</body></html>`;
    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.title.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const checkAnswer = (questionId: string) => {
    const q = topic.questions.concat(addedQuestions).find(item => item.id === questionId);
    if (!q) return;
    let isCorrect = false;
    if (q.type === 'mcq' || q.type === 'true_false') {
        isCorrect = userAnswers[questionId] === q.correctAnswer;
    } else {
        isCorrect = aiEvaluation[questionId]?.isCorrect ?? false;
    }
    if (isCorrect) { setCurrentStreak(prev => prev + 1); } else { setCurrentStreak(0); }
    setShowFeedback(prev => ({ ...prev, [questionId]: true }));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-3">
          <span className="text-3xl">{topicEmoji}</span> {topic.title}
        </h1>
        <button onClick={exportToWord} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 hover:from-blue-100 hover:to-indigo-100 font-bold rounded-xl transition-all border-2 border-indigo-200 shadow-sm hover:shadow text-sm" title="Xuất Word">
          <Download size={16} />
          <span className="hidden sm:inline">Xuất Word</span>
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="flex bg-purple-100/60 p-1.5 rounded-2xl w-fit border border-purple-200/50">
        <button onClick={() => setActiveTab('knowledge')} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'knowledge' ? 'bg-white text-purple-700 shadow-md' : 'text-slate-500 hover:text-purple-600'}`}>
          <span>📖</span> Lý thuyết
        </button>
        <button onClick={() => setActiveTab('practice')} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'practice' ? 'bg-white text-purple-700 shadow-md' : 'text-slate-500 hover:text-purple-600'}`}>
          <span>✏️</span> Luyện tập
        </button>
      </div>

      {/* Knowledge Tab */}
      {activeTab === 'knowledge' && (
        <div className="space-y-5">
          {topic.knowledge.map((k, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * idx }} className="glass-card p-6 rounded-2xl shadow-sm border border-purple-100/50 hover:shadow-md transition-all">
              <h3 className="text-lg font-extrabold text-purple-700 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow">{idx + 1}</span>
                <div className="prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{k.section}</ReactMarkdown></div>
              </h3>
              <ul className="space-y-3">
                {k.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3 text-slate-700">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 mt-2.5 shrink-0" />
                    <div className="leading-relaxed prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{point}</ReactMarkdown></div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      )}

      {/* Practice Tab */}
      {activeTab === 'practice' && !isFinished && !reviewMode && (
        <div className="space-y-6">
          {currentStreak > 0 && (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 text-amber-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
              <span className="text-3xl animate-wiggle">🔥</span>
              <p className="font-extrabold">Chuỗi thắng: {currentStreak} câu liên tiếp! Tuyệt vời!</p>
            </motion.div>
          )}
          {topic.questions.concat(addedQuestions).map((q, idx) => {
            const isAnswered = userAnswers[q.id] !== undefined;
            const isChecked = showFeedback[q.id];
            const isCorrect = userAnswers[q.id] === q.correctAnswer || (q.type === 'short_answer' || q.type === 'essay');

            return (
              <motion.div key={q.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * idx }} className="glass-card p-6 rounded-2xl shadow-sm border border-purple-100/50">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${q.type === 'mcq' ? 'bg-purple-100 text-purple-700' : q.type === 'true_false' ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-700'}`}>
                    {q.type === 'mcq' ? '🔘 Trắc nghiệm' : q.type === 'true_false' ? '✅ Đúng/Sai' : q.type === 'short_answer' ? '📝 Tự luận ngắn' : '📄 Tự luận'}
                  </span>
                  <span className="text-slate-400 text-sm font-bold">Câu {idx + 1}</span>
                </div>
                
                <div className="text-lg font-bold text-slate-800 mb-6 prose prose-lg max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{q.text}</ReactMarkdown>
                </div>

                {(q.type === 'mcq' || q.type === 'true_false') && q.options && (
                  <div className="space-y-2.5 mb-6">
                    {q.options.map((opt, oIdx) => {
                      const optionValue = q.type === 'mcq' ? opt.charAt(0) : opt;
                      const isSelected = userAnswers[q.id] === optionValue;
                      let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all font-medium ";
                      if (isChecked) {
                        if (optionValue === q.correctAnswer) btnClass += "bg-green-50 border-green-400 text-green-800";
                        else if (isSelected) btnClass += "bg-red-50 border-red-400 text-red-800";
                        else btnClass += "border-slate-200 text-slate-400 opacity-50";
                      } else {
                        btnClass += isSelected ? "bg-purple-50 border-purple-400 text-purple-800 shadow-sm" : "border-slate-200 hover:border-purple-300 hover:bg-purple-50/50 text-slate-700";
                      }
                      return (
                        <button key={oIdx} disabled={isChecked} onClick={() => handleAnswerSelect(q.id, optionValue)} className={btnClass}>
                          <div className="prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{opt}</ReactMarkdown></div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {(q.type === 'short_answer' || q.type === 'essay') && (
                  <div className="mb-6">
                    <textarea disabled={isChecked} value={userAnswers[q.id] || ''} onChange={(e) => handleAnswerSelect(q.id, e.target.value)} placeholder="Nhập câu trả lời của em... ✍️" className="w-full p-4 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none transition-all min-h-[120px] resize-y text-slate-700 font-medium" />
                  </div>
                )}

                {!isChecked ? (
                  <button onClick={() => checkAnswer(q.id)} disabled={!isAnswered} className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-300 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg disabled:shadow-none flex items-center gap-2">
                    <span>✨</span> Kiểm tra đáp án
                  </button>
                ) : (
                  <div className={`p-4 rounded-xl ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-blue-50 border-2 border-blue-200'}`}>
                    <div className="flex items-start gap-3">
                      {isCorrect && (q.type === 'mcq' || q.type === 'true_false') ? (
                        <span className="text-xl mt-0.5">🎉</span>
                      ) : (q.type === 'mcq' || q.type === 'true_false') ? (
                        <span className="text-xl mt-0.5">💡</span>
                      ) : (
                        <span className="text-xl mt-0.5">📝</span>
                      )}
                      <div className="flex-1">
                        <p className={`font-extrabold ${isCorrect && (q.type === 'mcq' || q.type === 'true_false') ? 'text-green-700' : 'text-slate-800'}`}>
                          {q.type === 'mcq' || q.type === 'true_false' 
                            ? (isCorrect ? 'Chính xác! Giỏi lắm! 🌟' : `Chưa đúng rồi. Đáp án đúng là: ${q.correctAnswer}`)
                            : (q.type === 'essay' && aiEvaluation[q.id] ? (aiEvaluation[q.id].isCorrect ? 'Chính xác theo AI! 🎉' : 'Chưa chính xác theo AI.') : 'Gợi ý đáp án:')}
                        </p>
                        
                        {(q.type === 'essay' && !isChecked) && (
                          <button disabled={loadingAIEval[q.id]} onClick={async () => { setLoadingAIEval(prev => ({ ...prev, [q.id]: true })); const evalRes = await checkEssayAnswerWithAI(q.text, userAnswers[q.id], q.correctAnswer); setAiEvaluation(prev => ({ ...prev, [q.id]: evalRes })); setLoadingAIEval(prev => ({ ...prev, [q.id]: false })); }} className="mt-2 text-sm text-purple-700 font-bold hover:text-purple-800 flex items-center gap-2">
                            {loadingAIEval[q.id] ? <Loader2 className="animate-spin" size={16} /> : <span>🤖</span>}
                            {loadingAIEval[q.id] ? 'Đang đánh giá...' : 'Nhờ AI đánh giá'}
                          </button>
                        )}
                        
                        {(q.type === 'short_answer' || q.type === 'essay') && aiEvaluation[q.id] && (
                          <div className="mt-2 text-purple-900 bg-purple-50 p-3 rounded-lg text-sm italic border border-purple-200">{aiEvaluation[q.id].feedback}</div>
                        )}
                        {(q.type === 'short_answer' || q.type === 'essay') && (
                          <div className="text-slate-700 mt-2 font-medium prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{q.correctAnswer}</ReactMarkdown></div>
                        )}
                        <div className="text-slate-600 mt-2 text-sm leading-relaxed prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{q.explanation}</ReactMarkdown></div>
                        
                        {!isCorrect && !aiAnalysis[q.id] && (
                          <button disabled={loadingAI[q.id]} onClick={async () => { setLoadingAI(prev => ({ ...prev, [q.id]: true })); const analysis = await analyzeWrongAnswer(q.text, userAnswers[q.id], q.correctAnswer, q.explanation, topic.knowledge.map(k => k.points.join(', ')).join('. ')); setAiAnalysis(prev => ({ ...prev, [q.id]: analysis })); setLoadingAI(prev => ({ ...prev, [q.id]: false })); }} className="mt-4 flex items-center gap-2 text-sm text-purple-700 font-bold hover:text-purple-800 bg-purple-50 px-4 py-2 rounded-xl border border-purple-200 hover:bg-purple-100 transition-all">
                            {loadingAI[q.id] ? <Loader2 className="animate-spin" size={16} /> : <span>🤖</span>}
                            {loadingAI[q.id] ? 'Đang phân tích...' : 'Nhận phân tích từ AI'}
                          </button>
                        )}
                        
                        {aiAnalysis[q.id] && (
                          <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-xl border-2 border-purple-200">
                            <p className="font-extrabold text-purple-800 text-sm mb-2 flex items-center gap-2"><span>🤖</span> AI phân tích:</p>
                            <div className="text-purple-900 text-sm leading-relaxed prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{aiAnalysis[q.id]}</ReactMarkdown></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}

          {/* Bottom Actions */}
          <div className="pt-6 border-t-2 border-purple-100 space-y-4">
            {!newQuestion && (
              <button disabled={loadingNewQuestion} onClick={async () => { setLoadingNewQuestion(true); try { const newQ = await generateEssayQuestion(topic.title, topic.knowledge.map(k => k.points.join(', ')).join('. ')); setNewQuestion({ ...newQ, id: `generated-${Date.now()}`, type: 'essay' }); } catch (e) { alert("Lỗi khi tạo câu hỏi, vui lòng thử lại."); } finally { setLoadingNewQuestion(false); } }} className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-extrabold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2">
                {loadingNewQuestion ? <Loader2 className="animate-spin" /> : <span className="text-xl">🤖</span>}
                Tạo câu hỏi tự luận mới với AI
              </button>
            )}
            {newQuestion && (
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-2xl border-2 border-purple-200">
                <h3 className="font-extrabold text-purple-900 mb-2 flex items-center gap-2"><span>✨</span> Câu hỏi mới tạo bởi AI:</h3>
                <p className="text-purple-800 mb-4">{newQuestion.text}</p>
                <div className="flex gap-3">
                  <button onClick={() => { setAddedQuestions(prev => [...prev, newQuestion]); setNewQuestion(null); }} className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition-all">Thêm vào bài</button>
                  <button onClick={() => setNewQuestion(null)} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2.5 px-5 rounded-xl transition-all">Bỏ qua</button>
                </div>
              </div>
            )}
            <button onClick={() => { const allQ = topic.questions.concat(addedQuestions); const correct = allQ.filter(q => userAnswers[q.id] === q.correctAnswer || (q.type === 'short_answer' || q.type === 'essay')).length; const score = Math.round((correct / allQ.length) * 100); setTopicProgress(prev => ({ ...prev, [topicId]: { completed: true, score } })); setIsFinished(true); }} className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-purple-500/20 transition-all flex items-center justify-center gap-2">
              <Trophy size={20} /> Hoàn thành chủ đề
            </button>
          </div>
        </div>
      )}

      {/* Finished Screen */}
      {activeTab === 'practice' && isFinished && !reviewMode && (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-8 rounded-3xl text-center space-y-6 border border-purple-100">
          <span className="text-6xl block animate-bounce-soft">🏆</span>
          <h2 className="text-2xl font-extrabold text-slate-800">Em đã hoàn thành chủ đề!</h2>
          <div className="flex justify-center gap-8 py-4">
            <div className="text-center">
              <p className="text-sm text-slate-500 font-bold">Điểm số</p>
              <p className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                {Math.round((topic.questions.filter(q => userAnswers[q.id] === q.correctAnswer || (q.type === 'short_answer' || q.type === 'essay')).length / topic.questions.length) * 100)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-500 font-bold">Đúng</p>
              <p className="text-4xl font-extrabold text-green-600">
                {topic.questions.filter(q => userAnswers[q.id] === q.correctAnswer || (q.type === 'short_answer' || q.type === 'essay')).length}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-500 font-bold">Sai</p>
              <p className="text-4xl font-extrabold text-red-500">{incorrectQuestions.length}</p>
            </div>
          </div>
          {incorrectQuestions.length > 0 && (
            <button onClick={() => setReviewMode(true)} className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 mx-auto">
              <span>📋</span> Xem lại câu sai
            </button>
          )}
        </motion.div>
      )}

      {/* Review Mode */}
      {activeTab === 'practice' && reviewMode && (
        <div className="space-y-5">
          <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2"><span>📋</span> Câu hỏi làm sai</h2>
          {incorrectQuestions.map((q) => (
            <div key={q.id} className="glass-card p-6 rounded-2xl border-2 border-red-100">
              <p className="font-bold mb-4 prose max-w-none">Câu hỏi: <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{q.text}</ReactMarkdown></p>
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                <p className="font-extrabold text-green-800 flex items-center gap-2"><span>✅</span> Đáp án đúng:</p>
                <div className="text-slate-700 mt-1 prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{q.correctAnswer}</ReactMarkdown></div>
              </div>
            </div>
          ))}
          <button onClick={() => setReviewMode(false)} className="w-full bg-gradient-to-r from-slate-600 to-slate-700 text-white font-extrabold py-4 rounded-2xl transition-all flex items-center justify-center gap-2">
            <ArrowRight size={18} /> Quay lại kết quả
          </button>
        </div>
      )}
    </motion.div>
  );
}
