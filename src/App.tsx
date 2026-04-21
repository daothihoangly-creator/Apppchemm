/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookOpen, Home, MessageCircle, FlaskConical, Menu, X, Gamepad2, LogOut, User as UserIcon, School, Atom, Beaker, TestTubes, Sparkles } from 'lucide-react';
import { chemistryData } from './data/chemistryData';
import Dashboard from './components/Dashboard';
import TopicView from './components/TopicView';
import Chatbot from './components/Chatbot';
import GameView from './components/GameView';
import CombinedQuizView from './components/CombinedQuizView';
import Auth, { StudentInfo, getStudentInfo, clearStudentInfo } from './components/Auth';
import SettingsModal, { getApiKey } from './components/SettingsModal';

const TOPIC_EMOJIS: Record<string, string> = {
  'topic-1': '⚗️',
  'topic-2': '⚛️',
  'topic-3': '🧮',
  'topic-4': '⚡',
};

const TOPIC_COLORS: Record<string, string> = {
  'topic-1': 'from-purple-400 to-indigo-400',
  'topic-2': 'from-teal-400 to-cyan-400',
  'topic-3': 'from-amber-400 to-orange-400',
  'topic-4': 'from-pink-400 to-rose-400',
};

export default function App() {
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(() => getStudentInfo());
  const [isSettingsOpen, setIsSettingsOpen] = useState(!getApiKey());

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [topicProgress, setTopicProgress] = useState<Record<string, { completed: boolean; score: number }>>(() => {
    const saved = localStorage.getItem('topicProgress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('topicProgress', JSON.stringify(topicProgress));
  }, [topicProgress]);

  if (!studentInfo) {
    return <Auth onEnter={(info) => setStudentInfo(info)} />;
  }

  const completedTopicIds = Object.keys(topicProgress).filter(id => topicProgress[id].completed);

  const renderContent = () => {
    if (activeTab === 'dashboard') return <Dashboard onSelectTopic={setActiveTab} topicProgress={topicProgress} completedTopicIds={completedTopicIds} studentName={studentInfo.name} />;
    if (activeTab === 'game') return <GameView />;
    if (activeTab === 'combined-quiz') return <CombinedQuizView topicProgress={topicProgress} />;
    return <TopicView topicId={activeTab} setTopicProgress={setTopicProgress} />;
  };

  const handleSignOut = () => {
    clearStudentInfo();
    setStudentInfo(null);
  };

  return (
    <div className="flex h-screen bg-chemistry-pattern font-sans text-slate-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 sidebar-gradient text-white transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 flex flex-col shadow-2xl`}>
        {/* Logo */}
        <div className="p-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-inner animate-pulse-glow">
              <span className="text-2xl">🧪</span>
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">ChemEdu</h1>
              <p className="text-[10px] text-purple-200/70 font-medium tracking-wider uppercase">Học Hóa vui vẻ</p>
            </div>
          </div>
          <button className="lg:hidden text-purple-200 hover:text-white transition-colors" onClick={() => setIsSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        
        {/* Student Info */}
        <div className="mx-4 my-3 p-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden flex-1 min-w-0">
              <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg shrink-0">
                {studentInfo.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm truncate text-white font-bold">{studentInfo.name}</p>
                <div className="flex items-center gap-1">
                  <School size={11} className="text-purple-300 shrink-0" />
                  <span className="text-[11px] text-purple-200">Lớp {studentInfo.className}</span>
                </div>
              </div>
            </div>
            <button onClick={handleSignOut} title="Đổi tài khoản" className="text-purple-300 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-all shrink-0">
              <LogOut size={15} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 pb-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${activeTab === 'dashboard' ? 'bg-white/20 text-white shadow-lg shadow-purple-900/20 scale-[1.02]' : 'text-purple-100 hover:bg-white/10 hover:text-white'}`}
          >
            <span className="text-lg">🏠</span>
            <span>Tổng quan</span>
          </button>

          <button 
            onClick={() => setActiveTab('game')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${activeTab === 'game' ? 'bg-white/20 text-white shadow-lg shadow-purple-900/20 scale-[1.02]' : 'text-purple-100 hover:bg-white/10 hover:text-white'}`}
          >
            <span className="text-lg">🎮</span>
            <span>Trò chơi</span>
          </button>
          
          <div className="pt-5 pb-2 px-1">
            <p className="text-[11px] font-bold text-purple-300/80 uppercase tracking-widest flex items-center gap-2">
              <Sparkles size={12} />
              Chủ đề học tập
            </p>
          </div>
          
          {chemistryData.map((topic, idx) => (
            <button
              key={topic.id}
              onClick={() => setActiveTab(topic.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left font-semibold ${activeTab === topic.id ? 'bg-white/20 text-white shadow-lg shadow-purple-900/20 scale-[1.02]' : 'text-purple-100 hover:bg-white/10 hover:text-white'}`}
            >
              <span className="text-lg">{TOPIC_EMOJIS[topic.id] || '📚'}</span>
              <span className="text-sm truncate">{topic.title}</span>
              {topicProgress[topic.id]?.completed && (
                <span className="ml-auto text-xs bg-green-400/20 text-green-300 px-2 py-0.5 rounded-full font-bold">✓</span>
              )}
            </button>
          ))}
        </nav>

        {/* Decorative chemistry elements */}
        <div className="p-4 border-t border-white/10 text-center">
          <div className="flex justify-center gap-3 text-2xl opacity-40 animate-bounce-soft">
            <span>🔬</span>
            <span>🧫</span>
            <span>💊</span>
            <span>🧬</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="bg-white/80 backdrop-blur-md border-b border-purple-100/50 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="text-purple-400 hover:text-purple-600 lg:hidden transition-colors">
              <Menu size={24} />
            </button>
            <div className="font-extrabold text-lg flex items-center gap-2 lg:hidden">
              <span className="text-xl">🧪</span>
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">ChemEdu</span>
            </div>
          </div>
          
          <button 
            onClick={() => setIsSettingsOpen(true)} 
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 hover:from-amber-100 hover:to-orange-100 font-bold text-sm transition-all border border-amber-200 shadow-sm hover:shadow"
          >
            <span>🔑</span>
            Cấu hình API Key
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto pb-24">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Floating Chat Button */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-2xl shadow-xl shadow-purple-500/30 flex items-center justify-center transition-all hover:scale-110 hover:rotate-3 z-50"
      >
        {isChatOpen ? <X size={24} /> : <span className="text-2xl">🤖</span>}
      </button>

      {/* Chatbot Panel */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] bg-white rounded-2xl shadow-2xl shadow-purple-500/10 border border-purple-100 overflow-hidden z-50 flex flex-col">
          <Chatbot currentTopicId={activeTab !== 'dashboard' ? activeTab : undefined} />
        </div>
      )}

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}
