import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Search,
  Target,
} from 'lucide-react';
import { EXAM_CATEGORIES, EXAM_PROGRAMS } from '../data/competitionsData';
import { downloadExamRoadmapPdf } from '../utils/pdfGenerator';

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(EXAM_PROGRAMS[0].id);

  const filtered = EXAM_PROGRAMS.filter((exam) => {
    const matchesCat = selectedCategory === 'All' || exam.category === selectedCategory;
    const q = query.toLowerCase();
    const matchesSearch =
      !q ||
      exam.shortName.toLowerCase().includes(q) ||
      exam.fullName.toLowerCase().includes(q) ||
      exam.tagline.toLowerCase().includes(q) ||
      exam.keySubjects.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
            <Target className="h-4 w-4" />
            Competitive Exam Programs
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            All Competition Programs & Syllabi
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Select your target track to explore selection stages, download offline syllabus PDFs, or
            grab free Google PDFs.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search RRB, IBPS, SSC, UPSC..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {EXAM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Programs List */}
      <div className="mt-8 space-y-5">
        {filtered.map((exam) => {
          const isOpen = expandedId === exam.id;
          return (
            <div
              key={exam.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold text-blue-700">
                        {exam.category}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        Conducted by: {exam.conductingBody}
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900">{exam.fullName}</h2>
                    <p className="text-sm text-slate-600">{exam.tagline}</p>
                    <p className="text-xs font-medium text-slate-500">
                      <strong>Eligibility:</strong> {exam.eligibility}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadExamRoadmapPdf(exam)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                    >
                      <Download className="h-4 w-4" />
                      Download Syllabus PDF
                    </button>
                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(exam.googlePdfQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Google Free PDFs
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={exam.officialPortal}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      Official Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Selection Stages */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {exam.selectionStages.map((stage, idx) => (
                    <div key={stage} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Stage {idx + 1}: {stage}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : exam.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  {isOpen ? 'Hide Detailed Syllabus' : 'View Detailed Syllabus Modules'}
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>

              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50 px-6 py-5">
                  <h3 className="text-sm font-bold text-slate-900">Core Syllabus Breakdown</h3>
                  <ul className="mt-3 space-y-2">
                    {exam.syllabusModules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
