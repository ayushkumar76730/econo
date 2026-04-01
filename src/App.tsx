/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { curriculum, Lesson } from './data/curriculum';
import { Sidebar } from './components/Sidebar';
import { LessonView } from './components/LessonView';
import { BookOpen, Menu, X } from 'lucide-react';

export default function App() {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Mobile Sidebar Overlay */}
      {!isSidebarOpen && (
        <button 
          className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md text-slate-600 hover:text-slate-900"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu size={24} />
        </button>
      )}

      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        fixed md:relative z-40 w-80 h-full bg-white border-r border-slate-200 shadow-sm transition-transform duration-300 ease-in-out flex flex-col`}
      >
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <BookOpen size={24} />
            </div>
            <h1 className="font-bold text-lg text-slate-800 leading-tight">NIOS Economics<br/><span className="text-sm font-normal text-slate-500">Study Companion</span></h1>
          </div>
          <button 
            className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-md"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <Sidebar 
            curriculum={curriculum} 
            activeLesson={activeLesson} 
            onSelectLesson={(lesson) => {
              setActiveLesson(lesson);
              if (window.innerWidth < 768) {
                setIsSidebarOpen(false);
              }
            }} 
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {activeLesson ? (
          <LessonView lesson={activeLesson} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6 text-indigo-400">
              <BookOpen size={48} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome to your Economics Study Guide</h2>
            <p className="text-slate-500 max-w-md">
              Select a lesson from the sidebar to start learning. You'll get AI-generated study notes, flashcards, and practice quizzes for each topic.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
