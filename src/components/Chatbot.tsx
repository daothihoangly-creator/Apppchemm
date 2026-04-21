import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { askChemistryQuestion } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

interface ChatbotProps {
  currentTopicId?: string;
}

export default function Chatbot({ currentTopicId }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('chatHistory');
    return saved ? JSON.parse(saved) : [
      { id: '1', role: 'ai', content: 'Chào em! 👋 Mình là gia sư Hóa học AI. Em có câu hỏi gì về bài học không nào? 🧪' }
    ];
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const responseText = await askChemistryQuestion(newMessages, currentTopicId);
    
    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', content: responseText };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([
      { id: '1', role: 'ai', content: 'Chào em! 👋 Mình là gia sư Hóa học AI. Em có câu hỏi gì về bài học không nào? 🧪' }
    ]);
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <span className="text-lg">🤖</span>
          </div>
          <div>
            <h3 className="font-extrabold text-sm">Gia sư Hóa học AI</h3>
            <p className="text-purple-200 text-[10px] flex items-center gap-1">
              <Sparkles size={10} /> Powered by Gemini
            </p>
          </div>
        </div>
        <button onClick={clearChat} title="Xóa lịch sử chat" className="text-purple-200 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-all">
          <Trash2 size={15} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-purple-50/50 to-white">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-gradient-to-br from-purple-400 to-indigo-500' : 'bg-gradient-to-br from-teal-400 to-cyan-500'}`}>
              {msg.role === 'user' ? <span className="text-sm">👤</span> : <span className="text-sm">🧪</span>}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${msg.role === 'user' ? 'chat-bubble-user text-white rounded-tr-sm' : 'chat-bubble-ai text-slate-700 rounded-tl-sm'}`}>
              {msg.role === 'user' ? (
                msg.content
              ) : (
                <div className="prose prose-sm prose-purple max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shrink-0 shadow-sm">
              <span className="text-sm">🧪</span>
            </div>
            <div className="chat-bubble-ai rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-purple-100 shrink-0">
        <div className="flex items-center gap-2 bg-purple-50/80 rounded-2xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-purple-300 focus-within:bg-white transition-all border border-purple-100 focus-within:border-purple-300">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Hỏi gia sư... 💬"
            className="flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder:text-purple-300 font-medium"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-2 rounded-xl disabled:opacity-40 transition-all hover:scale-105 hover:shadow-md disabled:hover:scale-100"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
