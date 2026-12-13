import { useEffect, useState } from 'react';
import { StudyContext } from './studyContextInstance';

const STORAGE_KEY = 'compitverse_guest_state_v1';

const defaultState = {
  preferredLanguage: 'All',
  targetExam: 'RRB',
  savedVideoIds: [],
  savedPdfIds: [],
  savedJournalIds: [],
  quizHistory: [],
};

export function StudyProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setPreferredLanguage = (lang) =>
    setState((prev) => ({ ...prev, preferredLanguage: lang }));

  const setTargetExam = (exam) =>
    setState((prev) => ({ ...prev, targetExam: exam }));

  const toggleSaved = (key, id) => {
    setState((prev) => {
      const list = prev[key] || [];
      const exists = list.includes(id);
      return {
        ...prev,
        [key]: exists ? list.filter((item) => item !== id) : [...list, id],
      };
    });
  };

  const addQuizResult = ({ exam, score, total }) => {
    const entry = {
      id: `${exam}-${score}-${total}-${Math.random().toString(36).slice(2, 8)}`,
      exam,
      score,
      total,
      date: new Date().toLocaleDateString(),
    };
    setState((prev) => ({
      ...prev,
      quizHistory: [entry, ...prev.quizHistory].slice(0, 20),
    }));
  };

  const totalSavedCount =
    state.savedVideoIds.length + state.savedPdfIds.length + state.savedJournalIds.length;

  return (
    <StudyContext.Provider
      value={{
        ...state,
        totalSavedCount,
        setPreferredLanguage,
        setTargetExam,
        toggleSavedVideo: (id) => toggleSaved('savedVideoIds', id),
        toggleSavedPdf: (id) => toggleSaved('savedPdfIds', id),
        toggleSavedJournal: (id) => toggleSaved('savedJournalIds', id),
        addQuizResult,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}
