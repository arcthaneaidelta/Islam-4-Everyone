import React, { useState } from 'react';
import { Search, Bookmark, Copy } from 'lucide-react';
import { HADITHS, HADITH_COLLECTIONS } from '../../data/hadithData';
import { useApp } from '../../store/AppContext';

export const HadithPage: React.FC = () => {
  const { state, toggleHadithBookmark, showToast } = useApp();
  const [collection, setCollection] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = HADITHS.filter((h) => {
    const matchCol = collection === 'All' || h.collection === collection;
    const matchQuery =
      !query.trim() ||
      h.english.toLowerCase().includes(query.toLowerCase()) ||
      h.category.toLowerCase().includes(query.toLowerCase()) ||
      h.collection.toLowerCase().includes(query.toLowerCase());
    return matchCol && matchQuery;
  });

  return (
    <div className="space-y-7">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">Prophetic Traditions</span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Hadith Library</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Curated authentic demonstration narrations with verified collection references.
        </p>
      </div>

      {/* Search & Collection Pills */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#85877F] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Hadith by topic, text, or collection..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm focus:outline-none focus:border-[#354438]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {HADITH_COLLECTIONS.map((col) => (
            <button
              key={col}
              onClick={() => setCollection(col)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                collection === col
                  ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                  : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]'
              }`}
            >
              {col}
            </button>
          ))}
        </div>
      </div>

      {/* Hadith Cards */}
      <div className="space-y-4">
        {filtered.map((h) => {
          const saved = state.bookmarks.hadiths.includes(h.id);
          return (
            <article
              key={h.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] text-xs font-medium text-[#354438] dark:text-[#C8B99F]">
                    {h.collection}
                  </span>
                  <span className="text-xs text-[#A88B65]">{h.grade}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`"${h.english}" — ${h.reference}`);
                      showToast('Hadith copied');
                    }}
                    className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#85877F]"
                    aria-label="Copy Hadith"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleHadithBookmark(h.id)}
                    className={`p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] ${
                      saved ? 'text-[#A88B65]' : 'text-[#85877F]'
                    }`}
                    aria-label="Bookmark Hadith"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="font-arabic text-2xl text-right leading-[2.1]">{h.arabic}</p>
              <p className="text-base leading-relaxed">“{h.english}”</p>
              <div className="pt-3 border-t border-[#E5E1D8] dark:border-[#2E3D36] flex flex-wrap justify-between gap-2 text-xs text-[#85877F]">
                <span>{h.narrator}</span>
                <span>
                  {h.bookNumber} · {h.reference}
                </span>
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center py-12 text-sm text-[#85877F]">No matching Hadith found.</p>
        )}
      </div>
    </div>
  );
};
