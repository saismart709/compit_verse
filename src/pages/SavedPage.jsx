import { Bookmark, Download, PlayCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FREE_PDF_PACKS, JOURNALS_DATA, VIDEO_LECTURES } from '../data/competitionsData';
import { downloadStudyPdf } from '../utils/pdfGenerator';
import { useStudy } from '../context/useStudy';

export default function SavedPage({ onOpenVideo }) {
  const {
    savedVideoIds,
    savedPdfIds,
    savedJournalIds,
    toggleSavedVideo,
    toggleSavedPdf,
    toggleSavedJournal,
  } = useStudy();

  const savedVideos = VIDEO_LECTURES.filter((v) => savedVideoIds.includes(v.id));
  const savedPdfs = FREE_PDF_PACKS.filter((p) => savedPdfIds.includes(p.id));
  const savedJournals = JOURNALS_DATA.filter((j) => savedJournalIds.includes(j.id));

  const isEmpty =
    savedVideos.length === 0 && savedPdfs.length === 0 && savedJournals.length === 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <ShieldCheck className="h-4 w-4" />
          Stored Locally in Your Browser • Zero Login Needed
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Your Saved Study Vault</h1>
        <p className="mt-1 text-sm text-slate-600">
          Quick access to all bookmarked English, Telugu & Hindi lectures, journals, and PDFs.
        </p>
      </div>

      {isEmpty ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Bookmark className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-3 text-lg font-bold text-slate-900">No saved items yet</h2>
          <p className="mt-1 text-sm text-slate-500">
            Bookmark any video lecture, journal, or PDF pack and it will appear right here.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              to="/videos"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
            >
              Browse Videos
            </Link>
            <Link
              to="/resources"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Browse Free PDFs
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {savedVideos.length > 0 && (
            <section>
              <h2 className="text-lg font-extrabold text-slate-900">
                Saved Video Lectures ({savedVideos.length})
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedVideos.map((video) => (
                  <div
                    key={video.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <span className="text-xs font-bold text-blue-600">
                        {video.language} • {video.exam}
                      </span>
                      <h3 className="mt-1 text-sm font-bold text-slate-900">{video.title}</h3>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenVideo(video)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-slate-900 py-2 text-xs font-bold text-white hover:bg-blue-600"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Watch
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedVideo(video.id)}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedPdfs.length > 0 && (
            <section>
              <h2 className="text-lg font-extrabold text-slate-900">
                Saved PDF Packs ({savedPdfs.length})
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {savedPdfs.map((pdf) => (
                  <div
                    key={pdf.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <span className="text-xs font-bold text-emerald-600">{pdf.category}</span>
                      <h3 className="text-sm font-bold text-slate-900">{pdf.title}</h3>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          downloadStudyPdf({
                            filename: pdf.id,
                            title: pdf.title,
                            subtitle: `${pdf.category} • ${pdf.language}`,
                            sections: pdf.sections,
                            sourceUrl: pdf.officialLink,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <Download className="h-3.5 w-3.5" />
                        PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedPdf(pdf.id)}
                        className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedJournals.length > 0 && (
            <section>
              <h2 className="text-lg font-extrabold text-slate-900">
                Saved Journals ({savedJournals.length})
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {savedJournals.map((j) => (
                  <div
                    key={j.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <span className="text-xs font-bold text-amber-600">{j.frequency}</span>
                      <h3 className="text-sm font-bold text-slate-900">{j.name}</h3>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <a
                        href={j.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-blue-600"
                      >
                        Open
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleSavedJournal(j.id)}
                        className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
