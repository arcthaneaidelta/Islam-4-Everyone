import React, { useState } from 'react';
import { Bookmark, Copy, CheckCircle2, Volume2 } from 'lucide-react';
import { DUAS, DUA_CATEGORIES } from '../../data/duaData';
import { useApp } from '../../store/AppContext';
import { speakArabicDemo } from '../../utils/audioPlayer';

export const DuasPage: React.FC = () => {
  const { state, toggleDuaBookmark, toggleDuaRead, showToast } = useApp();
  const [category, setCategory] = useState<string>('All');

  const filtered = DUAS.filter((d) => category === 'All' || d.category === category);

  return (
    <div className="space-y-7">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">Supplications</span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Duas &amp; Adhkar</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Authentic prophetic supplications for morning, evening, travel, protection, and Ramadan.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {DUA_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              category === cat
                ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Duas List */}
      <div className="grid grid-cols-1 gap-5">
        {filtered.map((dua) => {
          const bookmarked = state.bookmarks.duas.includes(dua.id);
          const isRead = state.bookmarks.readDuas.includes(dua.id);

          return (
            <article
              key={dua.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#A88B65]">
                    {dua.category}
                  </span>
                  <h2 className="font-serif-display text-xl mt-0.5">{dua.title}</h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakArabicDemo(dua.arabic)}
                    className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#354438] dark:text-[#C8B99F]"
                    aria-label="Listen to Dua"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`${dua.arabic}\n${dua.translation} (${dua.source})`);
                      showToast('Dua copied');
                    }}
                    className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#85877F]"
                    aria-label="Copy Dua"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleDuaBookmark(dua.id)}
                    className={`p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] ${
                      bookmarked ? 'text-[#A88B65]' : 'text-[#85877F]'
                    }`}
                    aria-label="Bookmark Dua"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="font-arabic text-2xl sm:text-3xl text-right leading-[2.2]">
                {dua.arabic}
              </p>
              <p className="text-xs italic text-[#A88B65]">{dua.transliteration}</p>
              <p className="text-sm sm:text-base leading-relaxed">{dua.translation}</p>

              <div className="pt-3 border-t border-[#E5E1D8] dark:border-[#2E3D36] flex items-center justify-between text-xs text-[#85877F]">
                <span>Source: {dua.source}</span>
                <button
                  onClick={() => toggleDuaRead(dua.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border transition-colors ${
                    isRead
                      ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                      : 'border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isRead ? 'Read today' : 'Mark as read'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
