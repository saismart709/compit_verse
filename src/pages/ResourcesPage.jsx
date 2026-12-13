import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Download,
  ExternalLink,
  FileDown,
  Globe,
  Search,
} from 'lucide-react';
import { FREE_PDF_PACKS, OFFICIAL_PORTAL_LINKS } from '../data/competitionsData';
import { downloadStudyPdf } from '../utils/pdfGenerator';
import { useStudy } from '../context/useStudy';

export default function ResourcesPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [googleTopic, setGoogleTopic] = useState(initialQuery);
  const [googleLang, setGoogleLang] = useState('English');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const { savedPdfIds, toggleSavedPdf } = useStudy();

  const categories = ['All', 'RRB', 'Banking', 'SSC', 'UPSC & State PSC'];

  const filteredPdfs = FREE_PDF_PACKS.filter((pdf) => {
    const matchCat = categoryFilter === 'All' || pdf.category === categoryFilter;
    const q = googleTopic.toLowerCase();
    const matchText =
      !q ||
      pdf.title.toLowerCase().includes(q) ||
      pdf.description.toLowerCase().includes(q) ||
      pdf.category.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  const handleGooglePdfSearch = (e) => {
    e.preventDefault();
    const topic = googleTopic.trim() || 'RRB NTPC IBPS SSC previous year paper';
    const langSuffix = googleLang === 'English' ? '' : ` ${googleLang}`;
    const finalQuery = `${topic}${langSuffix} competitive exam notes filetype:pdf`;
    window.open(
      `https://www.google.com/search?q=${encodeURIComponent(finalQuery)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
          <FileDown className="h-4 w-4" />
          Free PDFs & Google Open Resources
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Downloadable Study PDFs & Google Free Resource Finder
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Download offline-ready study packs in one click, search Google directly for free
          <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs">filetype:pdf</code>
          materials, or access official government portals.
        </p>
      </div>

      {/* Google Free PDF Finder Widget */}
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
          <Globe className="h-4 w-4" />
          Google Free PDF Aggregator
        </div>
        <h2 className="mt-1 text-xl font-extrabold">
          Grab Any Free Competitive Exam PDF from Google
        </h2>
        <p className="mt-1 text-sm text-slate-300">
          Enter any exam name, previous year paper, journal, or subject and launch a precision PDF
          search on Google.
        </p>

        <form onSubmit={handleGooglePdfSearch} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={googleTopic}
              onChange={(e) => setGoogleTopic(e.target.value)}
              placeholder="e.g. RRB NTPC Previous Year Paper, IBPS PO Puzzles, Yojana PDF..."
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </div>
          <select
            value={googleLang}
            onChange={(e) => setGoogleLang(e.target.value)}
            className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none"
          >
            <option value="English">English</option>
            <option value="Telugu">Telugu</option>
            <option value="Hindi">Hindi</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            Find Free PDFs on Google
            <ExternalLink className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Category Filter */}
      <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Instant Offline Downloadable PDF Packs
        </h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                categoryFilter === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Downloadable Study PDF Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredPdfs.map((pdf) => {
          const isSaved = savedPdfIds.includes(pdf.id);
          return (
            <div
              key={pdf.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-700">
                    {pdf.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSavedPdf(pdf.id)}
                    className={`rounded-lg p-1.5 transition ${
                      isSaved
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                    aria-label="Bookmark PDF"
                  >
                    <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{pdf.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {pdf.pages} • {pdf.language}
                </p>
                <p className="mt-2 text-xs text-slate-600">{pdf.description}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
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
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </button>
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(pdf.googleSearchQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  More on Google
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Verified Official Government & Exam Portals */}
      <div className="mt-14">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Verified Official Free PDF & Textbook Portals
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Direct links to 100% authentic government books, official notifications, and past question
          papers.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_PORTAL_LINKS.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                    {portal.tag}
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400 transition group-hover:text-blue-600" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                  {portal.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600">{portal.coverage}</p>
              </div>
              <p className="mt-3 text-xs font-semibold text-blue-600">{portal.domain}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
