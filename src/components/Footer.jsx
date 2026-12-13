import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold text-slate-900">
                Compit<span className="text-blue-600">Verse</span>
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-600">
              Open-access, login-free competitive exam preparation platform covering RRB, Banking,
              SSC, UPSC, State PSC, and Defence with English, Telugu, and Hindi video lectures,
              official journals, and downloadable PDFs.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              Zero Sign-Up • Free For Every Aspirant
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/programs" className="hover:text-blue-600">Exam Programs (RRB/Bank/SSC)</Link></li>
              <li><Link to="/videos" className="hover:text-blue-600">Videos (English, Telugu, Hindi)</Link></li>
              <li><Link to="/journals" className="hover:text-blue-600">Journals & Current Affairs</Link></li>
              <li><Link to="/resources" className="hover:text-blue-600">Free Downloadable PDFs</Link></li>
              <li><Link to="/practice" className="hover:text-blue-600">Mock Practice Tests</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Official Sources</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><a href="https://ncert.nic.in/" target="_blank" rel="noreferrer" className="hover:text-blue-600">NCERT Textbooks</a></li>
              <li><a href="https://yojana.gov.in/" target="_blank" rel="noreferrer" className="hover:text-blue-600">Yojana & Kurukshetra</a></li>
              <li><a href="https://pib.gov.in/" target="_blank" rel="noreferrer" className="hover:text-blue-600">PIB Press Releases</a></li>
              <li><a href="https://www.rbi.org.in/" target="_blank" rel="noreferrer" className="hover:text-blue-600">RBI Bulletin & Reports</a></li>
              <li><a href="https://www.rrbcdg.gov.in/" target="_blank" rel="noreferrer" className="hover:text-blue-600">RRB Official Portal</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
          Built with React & Tailwind CSS • Login-Free Competitive Study Portal
        </div>
      </div>
    </footer>
  );
}
