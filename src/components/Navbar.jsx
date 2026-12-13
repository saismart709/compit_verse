import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  FileDown,
  GraduationCap,
  Menu,
  Newspaper,
  PlayCircle,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import { useStudy } from '../context/useStudy';

const navItems = [
  { to: '/', label: 'Home', icon: GraduationCap },
  { to: '/programs', label: 'Exam Programs', icon: Target },
  { to: '/videos', label: 'Videos (EN/TE/HI)', icon: PlayCircle },
  { to: '/journals', label: 'Journals', icon: Newspaper },
  { to: '/resources', label: 'Free PDFs', icon: FileDown },
  { to: '/practice', label: 'Mock Practice', icon: BookOpen },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { totalSavedCount, preferredLanguage, setPreferredLanguage } = useStudy();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 glass-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Compit<span className="text-blue-600">Verse</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              RRB • Banking • SSC • UPSC • Journals
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const NavIcon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                <NavIcon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <select
            aria-label="Preferred video language"
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Languages</option>
            <option value="English">English</option>
            <option value="Telugu">తెలుగు (Telugu)</option>
            <option value="Hindi">हिन्दी (Hindi)</option>
          </select>

          <Link
            to="/saved"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
          >
            <Bookmark className="h-3.5 w-3.5 text-blue-600" />
            Saved ({totalSavedCount})
          </Link>

          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Login Free
          </span>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const NavIcon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  <NavIcon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
            <Link
              to="/saved"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <span className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-blue-600" />
                Saved Study Vault
              </span>
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
                {totalSavedCount}
              </span>
            </Link>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
            <select
              aria-label="Preferred language"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Languages</option>
              <option value="English">English</option>
              <option value="Telugu">Telugu</option>
              <option value="Hindi">Hindi</option>
            </select>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Login Free
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
