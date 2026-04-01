import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Lesson } from '../data/curriculum';
import { generateStudyNotes } from '../services/geminiService';
import { Loader2, AlertCircle } from 'lucide-react';

export function NotesView({ lesson }: { lesson: Lesson }) {
  const [notes, setNotes] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    async function fetchNotes() {
      setLoading(true);
      setError(null);
      try {
        const content = await generateStudyNotes(lesson.title);
        if (isMounted) setNotes(content);
      } catch (err) {
        console.error(err);
        if (isMounted) setError('Failed to generate study notes. Please try again.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchNotes();
    return () => { isMounted = false; };
  }, [lesson.title]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <Loader2 size={32} className="animate-spin mb-4 text-indigo-500" />
        <p>Generating comprehensive study notes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-lg flex items-start gap-4">
        <AlertCircle className="flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold mb-1">Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="prose prose-slate prose-indigo max-w-none pb-12">
      <ReactMarkdown>{notes}</ReactMarkdown>
    </div>
  );
}
