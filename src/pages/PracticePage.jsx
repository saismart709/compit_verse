import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/competitionsData';
import { useStudy } from '../context/useStudy';

export default function PracticePage() {
  const { quizHistory, addQuizResult } = useStudy();
  const [selectedExam, setSelectedExam] = useState('All');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const examFilters = ['All', 'RRB', 'Banking', 'SSC', 'UPSC & Journals'];

  const activeQuestions = QUIZ_QUESTIONS.filter(
    (q) => selectedExam === 'All' || q.exam === selectedExam
  );

  const handleSelect = (qId, optionIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmit = () => {
    if (activeQuestions.length === 0) return;
    const correctCount = activeQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    setSubmitted(true);
    addQuizResult({
      exam: selectedExam,
      score: correctCount,
      total: activeQuestions.length,
    });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const currentScore = activeQuestions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
            <Award className="h-4 w-4" />
            Login-Free Assessment
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Competitive Mock Practice Quiz
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Practice RRB, Banking, SSC & Journal MCQs with instant explanations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {examFilters.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => {
                setSelectedExam(ex);
                setAnswers({});
                setSubmitted(false);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selectedExam === ex
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {submitted && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Result Summary
            </p>
            <h2 className="mt-0.5 text-2xl font-extrabold text-slate-900">
              You scored {currentScore} / {activeQuestions.length} (
              {Math.round((currentScore / activeQuestions.length) * 100)}%)
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-blue-600"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake Quiz
          </button>
        </div>
      )}

      <div className="mt-8 space-y-6">
        {activeQuestions.map((q, idx) => {
          const userPick = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                  Q{idx + 1}
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                  {q.exam} • {q.topic}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">{q.question}</h3>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = userPick === optIdx;
                  const isCorrect = q.correctIndex === optIdx;

                  let styleClass =
                    'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40';
                  if (submitted) {
                    if (isCorrect) {
                      styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                    } else if (isSelected && !isCorrect) {
                      styleClass = 'border-red-400 bg-red-50 text-red-900';
                    }
                  } else if (isSelected) {
                    styleClass = 'border-blue-600 bg-blue-50 text-blue-900 font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {submitted && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && activeQuestions.length > 0 && (
        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
          >
            Submit & Check Answers
          </button>
        </div>
      )}

      {quizHistory.length > 0 && (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-extrabold text-slate-900">
            Recent Practice Scores (Saved Locally — No Login)
          </h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {quizHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs"
              >
                <span className="font-bold text-slate-900">{item.exam}</span>:{' '}
                <span className="font-bold text-blue-600">
                  {item.score}/{item.total}
                </span>{' '}
                <span className="text-slate-400">({item.date})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
