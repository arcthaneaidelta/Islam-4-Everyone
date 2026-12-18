import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark, BookOpen, ArrowRight } from 'lucide-react';
import { SURAHS } from '../../data/quranData';
import { useApp } from '../../store/AppContext';

export const QuranLibraryPage: React.FC = () => {
  const { state } = useApp();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'surah' | 'juz'>('surah');

  const filtered = SURAHS.filter(
    (s) =>
      s.nameEnglish.toLowerCase().includes(query.toLowerCase()) ||
      s.meaning.toLowerCase().includes(query.toLowerCase()) ||
      String(s.number).includes(query)
  );

  const lastSurah = SURAHS.find((s) => s.number === state.lastRead.surahNumber) || SURAHS[0];

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">Holy Quran</span>
          <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Quran Library</h1>
          <p className="text-sm text-[#85877F] mt-1">
            Verified demonstration Surahs with Uthmanic script, translations, Tafsir, and audio.
          </p>
        </div>

        <Link
          to={`/app/quran/reading?surah=${lastSurah.number}`}
          className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#354438] text-[#F7F5EF] text-sm hover:bg-[#202E28] transition-colors self-start"
        >
          <BookOpen className="w-4 h-4 text-[#C8B99F]" />
          <span>Continue: {lastSurah.nameEnglish}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Search & Mode Tabs */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#85877F] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Surah by name, meaning, or number..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm focus:outline-none focus:border-[#354438]"
          />
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#EEEAE0] dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] self-start">
          {(['surah', 'juz'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setMode(tab)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                mode === tab
                  ? 'bg-white dark:bg-[#222F29] text-[#202E28] dark:text-[#F2EFE9] shadow-2xs'
                  : 'text-[#85877F]'
              }`}
            >
              Browse by {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Surah Grid */}
      {mode === 'surah' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((surah) => {
            const hasBookmark = state.bookmarks.verses.some((v) =>
              v.startsWith(`${surah.number}:`)
            );
            return (
              <Link
                key={surah.number}
                to={`/app/quran/reading?surah=${surah.number}`}
                className="flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EEEAE0] dark:bg-[#222F29] flex items-center justify-center text-xs font-semibold tabular-nums text-[#354438] dark:text-[#C8B99F]">
                    {surah.number}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-medium text-base group-hover:text-[#354438] dark:group-hover:text-[#C8B99F]">
                        {surah.nameEnglish}
                      </h2>
                      {hasBookmark && <Bookmark className="w-3.5 h-3.5 text-[#A88B65]" />}
                    </div>
                    <p className="text-xs text-[#85877F]">
                      {surah.meaning} · {surah.revelationType} · {surah.versesCount} verses
                    </p>
                  </div>
                </div>
                <span className="font-quran text-2xl text-[#202E28] dark:text-[#F2EFE9]">
                  {surah.nameArabic}
                </span>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { juz: 1, label: 'Juz 1 — Alif Lam Meem', surahs: [1, 2] },
            { juz: 30, label: "Juz 30 — 'Amma", surahs: [94, 103, 112, 113, 114] },
          ].map((group) => (
            <div
              key={group.juz}
              className="p-6 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] space-y-3"
            >
              <p className="text-xs uppercase tracking-widest text-[#A88B65]">Juz {group.juz}</p>
              <h3 className="font-serif-display text-xl">{group.label}</h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {group.surahs.map((num) => {
                  const s = SURAHS.find((x) => x.number === num);
                  if (!s) return null;
                  return (
                    <Link
                      key={num}
                      to={`/app/quran/reading?surah=${num}`}
                      className="px-3.5 py-1.5 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] text-xs font-medium hover:bg-[#354438] hover:text-[#F7F5EF] transition-colors"
                    >
                      {s.number}. {s.nameEnglish}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
