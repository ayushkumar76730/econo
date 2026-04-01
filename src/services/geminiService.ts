import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateStudyNotes(lessonTitle: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a STRICTLY EXAM-FOCUSED study guide for the NIOS (National Institute of Open Schooling) Economics theory exam, specifically for the lesson: "${lessonTitle}". 
    Focus ONLY on materials likely to appear in the board exam. 
    Include: 
    1. "Must-Know" Definitions & Keywords
    2. Key Differences (e.g., Micro vs Macro) - format as clear comparisons
    3. Important Formulas or Graph descriptions
    4. "Exam Tips" for scoring high in this specific chapter.
    Format beautifully in Markdown. Do not include fluff.`,
  });
  return response.text || "Failed to generate notes.";
}

export interface Flashcard {
  term: string;
  definition: string;
}

export async function generateFlashcards(lessonTitle: string): Promise<Flashcard[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 8 highly probable exam-focused flashcards for the NIOS Economics lesson: "${lessonTitle}". Focus strictly on definitions, formulas, and key points that are frequently asked in board exams.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            term: { type: Type.STRING, description: "The key term, concept, or formula name" },
            definition: { type: Type.STRING, description: "A clear, concise, exam-ready definition or formula" }
          },
          required: ["term", "definition"]
        }
      }
    }
  });
  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse flashcards JSON", e);
    return [];
  }
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export async function generateQuiz(lessonTitle: string): Promise<QuizQuestion[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a 5-question multiple choice quiz for the NIOS Economics lesson: "${lessonTitle}". These MUST be past-paper style questions or highly probable exam questions to test board exam readiness.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            correctAnswerIndex: { type: Type.INTEGER, description: "0-based index of the correct option" },
            explanation: { type: Type.STRING, description: "Exam-focused explanation of why the answer is correct" }
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      }
    }
  });
  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse quiz JSON", e);
    return [];
  }
}

export interface ExamQuestion {
  marks: string;
  question: string;
  modelAnswer: string;
  keyPoints: string[];
}

export async function generateExamQuestions(lessonTitle: string): Promise<ExamQuestion[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 4 highly important subjective/theoretical questions for the NIOS Economics board exam from the lesson: "${lessonTitle}". 
    Include a mix of Short Answer (3-4 marks) and Long Answer (6-8 marks) questions typical of NIOS past papers.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            marks: { type: Type.STRING, description: "e.g., '3 Marks' or '6 Marks'" },
            question: { type: Type.STRING, description: "The exam question" },
            modelAnswer: { type: Type.STRING, description: "A comprehensive model answer that would score full marks" },
            keyPoints: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Bullet points of the marking scheme (what the examiner looks for)"
            }
          },
          required: ["marks", "question", "modelAnswer", "keyPoints"]
        }
      }
    }
  });
  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse exam questions JSON", e);
    return [];
  }
}
