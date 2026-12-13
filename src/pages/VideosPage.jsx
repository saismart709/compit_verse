import { useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  Globe,
  PlayCircle,
  Search,
} from 'lucide-react';
import { VIDEO_LANGUAGES, VIDEO_LECTURES } from '../data/competitionsData';
import { useStudy } from '../context/useStudy';

export default function VideosPage({ onOpenVideo }) {
  const { preferredLanguage, setPreferredLanguage, savedVideoIds, toggleSavedVideo } = useStudy();
  const [selectedExam, setSelectedExam] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const examOptions = ['All', 'RRB', 'Banking', 'SSC', 'UPSC & State PSC'];

  const filteredVideos = VIDEO_LECTURES.filter((video) => {
    const matchLang = preferredLanguage === 'All' || video.language === preferredLanguage;
    const matchExam = selectedExam === 'All' || video.exam === selectedExam;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      video.title.toLowerCase().includes(q) ||
      video.subject.toLowerCase().includes(q) ||
      video.keyNotes.toLowerCase().includes(q);
    return matchLang && matchExam && matchSearch;
  });

  const customYoutubeQuery = `${searchQuery || 'RRB Banking SSC'} ${
    preferredLanguage === 'All' ? 'English Telugu Hindi' : preferredLanguage
  } competitive exam class`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
            <Globe className="h-4 w-4" />
            Multi-Language Video Library
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Video Lectures in English, Telugu & Hindi
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Curated RRB, Banking, SSC, and Journal-based lectures — watch right here with zero
            login.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by topic, Quant, Yojana..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Language Tabs & Exam Filter */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {VIDEO_LANGUAGES.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setPreferredLanguage(lang)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                preferredLanguage === lang
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {lang === 'Telugu'
                ? 'తెలుగు (Telugu)'
                : lang === 'Hindi'
                ? 'हिन्दी (Hindi)'
                : lang}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Exam Track:</span>
          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            {examOptions.map((ex) => (
              <option key={ex} value={ex}>
                {ex}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => {
          const isSaved = savedVideoIds.includes(video.id);
          return (
            <div
              key={video.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => onOpenVideo(video)}
                className="group relative aspect-video w-full overflow-hidden bg-slate-900 text-left"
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
                <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {video.language}
                </span>
                <span className="absolute bottom-3 right-3 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {video.duration}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-600">
                      {video.exam} • {video.subject}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSavedVideo(video.id)}
                      className={`rounded-lg p-1.5 transition ${
                        isSaved
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark video'}
                    >
                      <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">{video.title}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {video.channel} • {video.level}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">{video.keyNotes}</p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenVideo(video)}
                    className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-bold text-white transition hover:bg-blue-600"
                  >
                    Watch Lecture
                  </button>
                  <a
                    href={video.playlistSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Playlists
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live YouTube Finder for Additional Topics */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            Need more lectures on a specific topic?
          </h3>
          <p className="mt-0.5 text-sm text-slate-600">
            Search YouTube directly filtered for <strong>{preferredLanguage}</strong> competitive
            exam classes.
          </p>
        </div>
        <a
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(customYoutubeQuery)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-red-700"
        >
          Search YouTube ({preferredLanguage})
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
