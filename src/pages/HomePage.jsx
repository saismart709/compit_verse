import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Newspaper,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  EXAM_PROGRAMS,
  FREE_PDF_PACKS,
  JOURNALS_DATA,
  VIDEO_LECTURES,
} from '../data/competitionsData';
import { downloadExamRoadmapPdf, downloadStudyPdf } from '../utils/pdfGenerator';
import { useStudy } from '../context/useStudy';

export default function HomePage({ onOpenVideo }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { preferredLanguage, setPreferredLanguage } = useStudy();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/resources?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const featuredVideos = VIDEO_LECTURES.filter((v) =>
    preferredLanguage === 'All' ? true : v.language === preferredLanguage
  ).slice(0, 3);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-200 ring-1 ring-white/20">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                100% Login-Free • Open Access For Every Competitive Aspirant
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Your Complete Hub for{' '}
                <span className="bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">
                  RRB, Banking, SSC & Competitive Journals
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                Watch structured video classes in <strong>English, Telugu & Hindi</strong>, study
                official journals like <strong>Yojana, Kurukshetra, PIB & RBI Bulletin</strong>,
                and download free Google & offline study PDFs instantly — no sign-up needed.
              </p>

              {/* Quick Search -> Free PDF & Resource Finder */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 flex max-w-xl flex-col gap-2 rounded-2xl bg-white/10 p-2 ring-1 ring-white/20 sm:flex-row"
              >
                <div className="flex flex-1 items-center gap-2 px-3">
                  <Search className="h-4 w-4 text-slate-300" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search RRB NTPC, IBPS PO, Yojana PDF, Reasoning..."
                    className="w-full bg-transparent py-2 text-sm text-white placeholder-slate-300 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  Find Free PDFs
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-slate-100"
                >
                  Explore Exam Programs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/videos"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/25 transition hover:bg-white/20"
                >
                  <PlayCircle className="h-4 w-4 text-blue-300" />
                  Watch EN / TE / HI Videos
                </Link>
              </div>
            </div>

            {/* Right Stats / Language Switcher Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    Quick Language Filter
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                    Instant Access
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-2">
                  {['All', 'English', 'Telugu', 'Hindi'].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setPreferredLanguage(lang)}
                      className={`rounded-xl px-2.5 py-2 text-xs font-bold transition ${
                        preferredLanguage === lang
                          ? 'bg-blue-500 text-white shadow'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-900/50 p-3.5">
                    <p className="text-2xl font-extrabold text-white">{EXAM_PROGRAMS.length}+</p>
                    <p className="text-xs text-slate-300">Exam Tracks (RRB, Bank, SSC)</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/50 p-3.5">
                    <p className="text-2xl font-extrabold text-blue-300">3 Languages</p>
                    <p className="text-xs text-slate-300">English • Telugu • Hindi</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/50 p-3.5">
                    <p className="text-2xl font-extrabold text-emerald-300">{JOURNALS_DATA.length}</p>
                    <p className="text-xs text-slate-300">Govt & Economy Journals</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/50 p-3.5">
                    <p className="text-2xl font-extrabold text-amber-300">Free PDFs</p>
                    <p className="text-xs text-slate-300">Offline Packs + Google Finder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Exam Programs Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Target className="h-4 w-4" />
              Competition Programs
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Structured Roadmaps for Every Major Exam
            </h2>
          </div>
          <Link
            to="/programs"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
          >
            View all programs & syllabi <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EXAM_PROGRAMS.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {exam.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {exam.selectionStages.length} Stages
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{exam.shortName}</h3>
                <p className="mt-1 text-sm text-slate-600">{exam.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exam.keySubjects.slice(0, 3).map((subj) => (
                    <span
                      key={subj}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {subj}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => downloadExamRoadmapPdf(exam)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Syllabus PDF
                </button>
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(exam.googlePdfQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  Google PDFs
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-Language Video Lectures Spotlight */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <Globe className="h-4 w-4" />
              English • Telugu • Hindi Video Classes
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Learn in Your Comfortable Language
            </h2>
          </div>
          <Link
            to="/videos"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
          >
            Browse all {VIDEO_LECTURES.length} lectures <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {featuredVideos.map((video) => (
            <div
              key={video.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => onOpenVideo(video)}
                className="relative block aspect-video w-full overflow-hidden bg-slate-900 text-left"
              >
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-blue-600 shadow-lg transition group-hover:scale-110">
                    <PlayCircle className="h-7 w-7" />
                  </div>
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white">
                  {video.language}
                </span>
                <span className="absolute bottom-3 right-3 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {video.duration}
                </span>
              </button>
              <div className="p-4">
                <span className="text-xs font-bold text-blue-600">
                  {video.exam} • {video.subject}
                </span>
                <h3 className="mt-1 line-clamp-2 text-base font-bold text-slate-900">
                  {video.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{video.keyNotes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Journals & Instant PDF Downloads Row */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Journals Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
                <Newspaper className="h-4 w-4" />
                Competitive Journals
              </span>
              <Link to="/journals" className="text-xs font-bold text-blue-600 hover:underline">
                All Journals →
              </Link>
            </div>
            <h3 className="mt-2 text-xl font-extrabold text-slate-900">
              Official Journals & Monthly Digests
            </h3>
            <div className="mt-4 space-y-3">
              {JOURNALS_DATA.slice(0, 3).map((j) => (
                <div
                  key={j.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                >
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{j.name}</h4>
                    <p className="text-xs text-slate-600">{j.focusArea}</p>
                  </div>
                  <a
                    href={j.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-blue-600 ring-1 ring-slate-200 hover:bg-blue-50"
                  >
                    Open
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Downloadable PDFs Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
                <FileText className="h-4 w-4" />
                Downloadable PDF Packs
              </span>
              <Link to="/resources" className="text-xs font-bold text-blue-600 hover:underline">
                All PDFs & Google Finder →
              </Link>
            </div>
            <h3 className="mt-2 text-xl font-extrabold text-slate-900">
              One-Click Offline Study PDFs
            </h3>
            <div className="mt-4 space-y-3">
              {FREE_PDF_PACKS.slice(0, 3).map((pdf) => (
                <div
                  key={pdf.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                >
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{pdf.title}</h4>
                    <p className="text-xs text-slate-600">
                      {pdf.category} • {pdf.pages}
                    </p>
                  </div>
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
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mock Quiz CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-7 text-white shadow-md sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
              <Sparkles className="h-4 w-4" />
              Instant Assessment • Zero Login
            </div>
            <h3 className="mt-1 text-2xl font-extrabold">
              Test Your Readiness for RRB, Banking & SSC
            </h3>
            <p className="mt-1 text-sm text-blue-100">
              Practice timed MCQs with instant step-by-step solutions saved right in your browser.
            </p>
          </div>
          <Link
            to="/practice"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow transition hover:bg-blue-50"
          >
            <BookOpen className="h-4 w-4" />
            Start Free Mock Quiz
          </Link>
        </div>
      </section>
    </div>
  );
}
