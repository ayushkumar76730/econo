import React, { useState, useEffect } from 'react';
import { Lesson } from '../data/curriculum';
import { NotesView } from './NotesView';
import { FlashcardsView } from './FlashcardsView';
import { QuizView } from './QuizView';
import { ExamQAView } from './ExamQAView';
import { BookOpen, Layers, HelpCircle, GraduationCap } from 'lucide-react';

interface LessonViewProps {
  lesson: Lesson;
}

type Tab = 'notes' | 'flashcards' | 'quiz' | 'examqa';

export function LessonView({ lesson }: LessonViewProps) {
  const [activeTab, setActiveTab] = useState<Tab>('notes');

  // Reset tab when lesson changes
  useEffect(() => {
    setActiveTab('notes');
  }, [lesson.id]);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 py-8 md:px-10 md:py-10 border-b border-slate-200 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-indigo-600 font-semibold text-sm tracking-wide uppercase mb-2">Lesson {lesson.id}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">{lesson.title}</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 px-6 md:px-10">
        <div className="max-w-4xl mx-auto flex gap-6 overflow-x-auto no-scrollbar">
          <TabButton 
            active={activeTab === 'notes'} 
            onClick={() => setActiveTab('notes')}
            icon={<BookOpen size={18} />}
            label="Exam Notes"
          />
          <TabButton 
            active={activeTab === 'flashcards'} 
            onClick={() => setActiveTab('flashcards')}
            icon={<Layers size={18} />}
            label="Flashcards"
          />
          <TabButton 
            active={activeTab === 'quiz'} 
            onClick={() => setActiveTab('quiz')}
            icon={<HelpCircle size={18} />}
            label="MCQ Quiz"
          />
          <TabButton 
            active={activeTab === 'examqa'} 
            onClick={() => setActiveTab('examqa')}
            icon={<GraduationCap size={18} />}
            label="Exam Q&A"
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-white">
        <div className="max-w-4xl mx-auto h-full">
          {activeTab === 'notes' && <NotesView lesson={lesson} />}
          {activeTab === 'flashcards' && <FlashcardsView lesson={lesson} />}
          {activeTab === 'quiz' && <QuizView lesson={lesson} />}
          {activeTab === 'examqa' && <ExamQAView lesson={lesson} />}
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
        active 
          ? 'border-indigo-600 text-indigo-600' 
          : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
