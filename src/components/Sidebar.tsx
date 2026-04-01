import React, { useState } from 'react';
import { Module, Lesson } from '../data/curriculum';
import { ChevronDown, ChevronRight, FileText } from 'lucide-react';

interface SidebarProps {
  curriculum: Module[];
  activeLesson: Lesson | null;
  onSelectLesson: (lesson: Lesson) => void;
}

export function Sidebar({ curriculum, activeLesson, onSelectLesson }: SidebarProps) {
  const [expandedModules, setExpandedModules] = useState<Record<number, boolean>>({
    1: true // Expand first module by default
  });

  const toggleModule = (moduleId: number) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  return (
    <div className="space-y-4">
      {curriculum.map((module) => (
        <div key={module.moduleId} className="border border-slate-200 rounded-lg overflow-hidden bg-white">
          <button
            className="w-full flex items-center justify-between p-3 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
            onClick={() => toggleModule(module.moduleId)}
          >
            <span className="font-semibold text-sm text-slate-700">{module.moduleTitle}</span>
            {expandedModules[module.moduleId] ? (
              <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />
            ) : (
              <ChevronRight size={16} className="text-slate-400 flex-shrink-0" />
            )}
          </button>
          
          {expandedModules[module.moduleId] && (
            <div className="p-2 space-y-1">
              {module.lessons.map((lesson) => {
                const isActive = activeLesson?.id === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson)}
                    className={`w-full flex items-start gap-3 p-2 rounded-md text-left text-sm transition-colors ${
                      isActive 
                        ? 'bg-indigo-50 text-indigo-700 font-medium' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <FileText size={16} className={`mt-0.5 flex-shrink-0 ${isActive ? 'text-indigo-500' : 'text-slate-400'}`} />
                    <span className="leading-tight">Lesson {lesson.id}: {lesson.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
