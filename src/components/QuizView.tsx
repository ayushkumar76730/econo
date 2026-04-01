import React, { useState, useEffect } from 'react';
import { Lesson } from '../data/curriculum';
import { generateQuiz, QuizQuestion } from '../services/geminiService';
import { Loader2, AlertCircle, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function QuizView({ lesson }: { lesson: Lesson }) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const fetchQuiz = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = await generateQuiz(lesson.title);
      setQuestions(q);
      setCurrentIndex(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setScore(0);
      setIsFinished(false);
    } catch (err) {
      console.error(err);
      setError('Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuiz();
  }, [lesson.title]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <Loader2 size={32} className="animate-spin mb-4 text-indigo-500" />
        <p>Crafting practice questions...</p>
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
          <button 
            onClick={fetchQuiz}
            className="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors text-sm font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <div className="w-24 h-24 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-3xl font-bold text-indigo-600">{percentage}%</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Quiz Completed!</h2>
        <p className="text-slate-600 mb-8">
          You scored {score} out of {questions.length} correctly.
        </p>
        <button
          onClick={fetchQuiz}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <RefreshCw size={18} />
          Generate New Quiz
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  const handleSelectAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (index === currentQuestion.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          Score: {score}
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm mb-6">
        <h3 className="text-xl md:text-2xl font-semibold text-slate-800 mb-8 leading-snug">
          {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let stateClass = "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700";
            let icon = null;

            if (isAnswered) {
              if (idx === currentQuestion.correctAnswerIndex) {
                stateClass = "border-green-500 bg-green-50 text-green-800";
                icon = <CheckCircle2 className="text-green-500" size={20} />;
              } else if (idx === selectedAnswer) {
                stateClass = "border-red-300 bg-red-50 text-red-800";
                icon = <XCircle className="text-red-500" size={20} />;
              } else {
                stateClass = "border-slate-200 opacity-50 text-slate-500";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectAnswer(idx)}
                disabled={isAnswered}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all ${stateClass}`}
              >
                <span className="font-medium">{option}</span>
                {icon}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-xl mb-6 ${
              selectedAnswer === currentQuestion.correctAnswerIndex 
                ? 'bg-green-50 border border-green-100' 
                : 'bg-indigo-50 border border-indigo-100'
            }`}
          >
            <h4 className={`font-semibold mb-2 ${
              selectedAnswer === currentQuestion.correctAnswerIndex ? 'text-green-800' : 'text-indigo-800'
            }`}>
              {selectedAnswer === currentQuestion.correctAnswerIndex ? 'Correct!' : 'Explanation'}
            </h4>
            <p className={selectedAnswer === currentQuestion.correctAnswerIndex ? 'text-green-700' : 'text-indigo-700'}>
              {currentQuestion.explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className={`px-8 py-3 rounded-lg font-medium transition-colors ${
            isAnswered 
              ? 'bg-slate-900 text-white hover:bg-slate-800' 
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      </div>
    </div>
  );
}
