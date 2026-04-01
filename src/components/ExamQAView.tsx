import React, { useState, useEffect } from 'react';
import { Lesson } from '../data/curriculum';
import { generateExamQuestions, ExamQuestion } from '../services/geminiService';
import { Loader2, AlertCircle, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ExamQAView({ lesson }: { lesson: Lesson }) {
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let isMounted = true;
    
    async function fetchQuestions() {
      setLoading(true);
      setError(null);
      try {
        const q = await generateExamQuestions(lesson.title);
        if (isMounted) {
          setQuestions(q);
          setRevealedAnswers({});
        }
      } catch (err) {
        console.error(err);
        if (isMounted) setError('Failed to generate exam questions. Please try again.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchQuestions();
    return () => { isMounted = false; };
  }, [lesson.title]);

  const toggleReveal = (index: number) => {
    setRevealedAnswers(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <Loader2 size={32} className="animate-spin mb-4 text-indigo-500" />
        <p>Analyzing past papers and generating important questions...</p>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-lg flex items-start gap-4">
        <AlertCircle className="flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold mb-1">Error</h3>
          <p>{error || "No questions generated."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-8">
        <h3 className="font-semibold text-indigo-800 mb-2 flex items-center gap-2">
          <CheckCircle2 size={18} />
          Exam Simulator Mode
        </h3>
        <p className="text-sm text-indigo-700">
          Read the question, try to write down or think of your answer, and then click "Reveal Model Answer" to see the marking scheme and a perfect board-level response.
        </p>
      </div>

      {questions.map((q, index) => (
        <div key={index} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="text-lg font-semibold text-slate-800 leading-snug">
                <span className="text-indigo-500 mr-2">Q{index + 1}.</span>
                {q.question}
              </h3>
              <span className="flex-shrink-0 bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {q.marks}
              </span>
            </div>
            
            <button
              onClick={() => toggleReveal(index)}
              className="mt-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors"
            >
              {revealedAnswers[index] ? (
                <><ChevronUp size={16} /> Hide Answer</>
              ) : (
                <><ChevronDown size={16} /> Reveal Model Answer</>
              )}
            </button>
          </div>

          <AnimatePresence>
            {revealedAnswers[index] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-slate-100 bg-slate-50"
              >
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Marking Scheme (Key Points)</h4>
                    <ul className="space-y-2">
                      {q.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Model Answer</h4>
                    <div className="prose prose-sm prose-slate max-w-none">
                      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{q.modelAnswer}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
