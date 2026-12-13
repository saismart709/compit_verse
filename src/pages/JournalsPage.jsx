import { Bookmark, Download, ExternalLink, Newspaper } from 'lucide-react';
import { JOURNALS_DATA } from '../data/competitionsData';
import { downloadStudyPdf } from '../utils/pdfGenerator';
import { useStudy } from '../context/useStudy';

export default function JournalsPage() {
  const { savedJournalIds, toggleSavedJournal } = useStudy();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
          <Newspaper className="h-4 w-4" />
          Competitive Journals & Digests
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Standard Government & Competitive Journals
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          High-scoring General Awareness, Descriptive Essays, and Banking Economy questions come
          directly from official Indian journals. Download structured summary PDFs or open official
          portals & Google PDFs below.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {JOURNALS_DATA.map((journal) => {
          const isSaved = savedJournalIds.includes(journal.id);
          return (
            <div
              key={journal.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-amber-50 px-3 py-0.5 text-xs font-bold text-amber-700">
                      {journal.frequency}
                    </span>
                    <h2 className="mt-2 text-xl font-extrabold text-slate-900">{journal.name}</h2>
                    <p className="text-xs font-medium text-slate-500">{journal.publisher}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSavedJournal(journal.id)}
                    className={`rounded-lg p-2 transition ${
                      isSaved
                        ? 'bg-amber-50 text-amber-600'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                    aria-label="Bookmark journal"
                  >
                    <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-800">{journal.focusArea}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {journal.relevantFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {journal.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    downloadStudyPdf({
                      filename: `${journal.id}-study-digest`,
                      title: `${journal.name} — Exam Study Digest`,
                      subtitle: `Publisher: ${journal.publisher} | Frequency: ${journal.frequency}`,
                      badge: 'CompitVerse Journal Digest',
                      sourceUrl: journal.officialUrl,
                      sections: [
                        {
                          heading: 'Focus Area & Exam Relevance',
                          bullets: [
                            `Focus: ${journal.focusArea}`,
                            `Highly Relevant For: ${journal.relevantFor.join(', ')}`,
                          ],
                        },
                        {
                          heading: 'Key Takeaways & How to Study',
                          bullets: journal.highlights,
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-600"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Summary PDF
                </button>
                <a
                  href={journal.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Official Portal
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={journal.googlePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100"
                >
                  Google PDFs
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
