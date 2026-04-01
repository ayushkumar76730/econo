import React, { useState, useEffect } from 'react';
import { Lesson } from '../data/curriculum';
import { generateFlashcards, Flashcard } from '../services/geminiService';
import { Loader2, AlertCircle, RotateCcw, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function FlashcardsView({ lesson }: { lesson: Lesson }) {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  const [knownCards, setKnownCards] = useState<Set<number>>(new Set());
  const [reviewCards, setReviewCards] = useState<Set<number>>(new Set());
  const [isFinished, setIsFinished] = useState(false);

  const fetchFlashcards = async () => {
    setLoading(true);
    setError(null);
    try {
      const cards = await generateFlashcards(lesson.title);
      setFlashcards(cards);
      setCurrentIndex(0);
      setIsFlipped(false);
      setKnownCards(new Set());
      setReviewCards(new Set());
      setIsFinished(false);
    } catch (err) {
      console.error(err);
      setError('Failed to generate flashcards. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlashcards();
  }, [lesson.title]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <Loader2 size={32} className="animate-spin mb-4 text-indigo-500" />
        <p>Extracting key exam terms and generating flashcards...</p>
      </div>
    );
  }

  if (error || flashcards.length === 0) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-lg flex items-start gap-4">
        <AlertCircle className="flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold mb-1">Error</h3>
          <p>{error || "No flashcards generated."}</p>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <div className="w-24 h-24 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-3xl font-bold text-indigo-600">{knownCards.size}/{flashcards.length}</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Review Complete!</h2>
        <p className="text-slate-600 mb-8">
          You mastered {knownCards.size} terms and need to review {reviewCards.size} terms.
        </p>
        <button
          onClick={fetchFlashcards}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <RefreshCw size={18} />
          Study Again
        </button>
      </div>
    );
  }

  const handleNext = (status: 'known' | 'review') => {
    if (status === 'known') {
      setKnownCards(prev => new Set(prev).add(currentIndex));
    } else {
      setReviewCards(prev => new Set(prev).add(currentIndex));
    }

    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < flashcards.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setIsFinished(true);
      }
    }, 150);
  };

  const currentCard = flashcards[currentIndex];

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto py-8">
      <div className="w-full flex justify-between items-center mb-6 text-sm font-medium">
        <span className="text-slate-500">Card {currentIndex + 1} of {flashcards.length}</span>
        <div className="flex gap-4">
          <span className="text-green-600 flex items-center gap-1"><ThumbsUp size={14}/> {knownCards.size}</span>
          <span className="text-orange-500 flex items-center gap-1"><ThumbsDown size={14}/> {reviewCards.size}</span>
        </div>
      </div>

      <div className="relative w-full aspect-[3/2] perspective-1000" onClick={() => setIsFlipped(!isFlipped)}>
        <motion.div
          className="w-full h-full relative preserve-3d cursor-pointer"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        >
          {/* Front */}
          <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-2xl shadow-sm flex flex-col items-center justify-center p-8 text-center hover:border-indigo-300 transition-colors">
            <span className="text-sm font-semibold text-indigo-500 uppercase tracking-wider mb-4">Exam Term</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">{currentCard.term}</h2>
            <p className="absolute bottom-6 text-sm text-slate-400 flex items-center gap-1">
              <RotateCcw size={14} /> Click to reveal definition
            </p>
          </div>

          {/* Back */}
          <div 
            className="absolute w-full h-full backface-hidden bg-indigo-50 border-2 border-indigo-100 rounded-2xl shadow-sm flex flex-col items-center justify-center p-8 text-center"
            style={{ transform: "rotateY(180deg)" }}
          >
            <span className="text-sm font-semibold text-indigo-500 uppercase tracking-wider mb-4">Definition</span>
            <p className="text-xl md:text-2xl text-slate-700 leading-relaxed">{currentCard.definition}</p>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isFlipped && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mt-8 w-full"
          >
            <button 
              onClick={(e) => { e.stopPropagation(); handleNext('review'); }}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 transition-colors font-medium"
            >
              <ThumbsDown size={20} />
              Need Review
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); handleNext('known'); }}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-colors font-medium"
            >
              <ThumbsUp size={20} />
              Got It
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
