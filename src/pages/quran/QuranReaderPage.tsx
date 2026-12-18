import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Copy,
  BookOpen,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { SURAHS, RECITERS, QuranVerse } from '../../data/quranData';
import { useApp, QuranTranslationId } from '../../store/AppContext';
import { speakArabicDemo, stopAudioDemo } from '../../utils/audioPlayer';

export const QuranReaderPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, updateState, toggleVerseBookmark, showToast } = useApp();

  const surahNum = Number(searchParams.get('surah')) || state.lastRead.surahNumber || 1;
  const surah = SURAHS.find((s) => s.number === surahNum) || SURAHS[0];

  const [activeVerseIdx, setActiveVerseIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [repeatVerse, setRepeatVerse] = useState(false);
  const [tafsirVerse, setTafsirVerse] = useState<QuranVerse | null>(null);
  const [controlsOpen, setControlsOpen] = useState(false);

  useEffect(() => {
    setActiveVerseIdx(0);
    setIsPlaying(false);
    stopAudioDemo();
    updateState((p) => ({
      ...p,
      lastRead: { surahNumber: surah.number, verseNumber: surah.verses[0]?.number || 1 },
    }));
  }, [surah.number, updateState]);

  useEffect(() => () => stopAudioDemo(), []);

  const playVerseAt = (idx: number) => {
    const verse = surah.verses[idx];
    if (!verse) {
      setIsPlaying(false);
      return;
    }
    setActiveVerseIdx(idx);
    setIsPlaying(true);
    const ok = speakArabicDemo(verse.arabic, () => {
      if (repeatVerse) {
        playVerseAt(idx);
      } else if (idx + 1 < surah.verses.length) {
        playVerseAt(idx + 1);
      } else {
        setIsPlaying(false);
      }
    });
    if (!ok) {
      setIsPlaying(false);
      showToast('Audio preview requires browser speech synthesis support', 'info');
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudioDemo();
      setIsPlaying(false);
    } else {
      playVerseAt(activeVerseIdx);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Top Reader Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E1D8] dark:border-[#2E3D36]">
        <div className="flex items-center gap-3">
          <Link
            to="/app/quran"
            className="p-2 rounded-full bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]"
            aria-label="Back to Quran library"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-serif-display text-2xl">{surah.nameEnglish}</h1>
            <p className="text-xs text-[#85877F]">
              {surah.meaning} · Juz {surah.juz} · {surah.revelationType}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={surah.number}
            onChange={(e) => setSearchParams({ surah: e.target.value })}
            aria-label="Select Surah"
            className="px-3 py-2 rounded-xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs"
          >
            {SURAHS.map((s) => (
              <option key={s.number} value={s.number}>
                {s.number}. {s.nameEnglish}
              </option>
            ))}
          </select>

          <button
            onClick={() => setControlsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs font-medium hover:border-[#354438]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Display
          </button>
        </div>
      </div>

      {/* Collapsible Reading Controls */}
      {controlsOpen && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="text-[#85877F] block">Translation</label>
            <select
              value={state.religious.translation}
              onChange={(e) =>
                updateState((p) => ({
                  ...p,
                  religious: {
                    ...p.religious,
                    translation: e.target.value as QuranTranslationId,
                  },
                }))
              }
              className="w-full px-3 py-2 rounded-lg bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
            >
              <option value="english">English (Saheeh Intl.)</option>
              <option value="simple">Simple English</option>
              <option value="urdu">Urdu (اردو)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[#85877F] block">
              Arabic Font Size ({state.religious.arabicFontSize}px)
            </label>
            <input
              type="range"
              min={22}
              max={44}
              value={state.religious.arabicFontSize}
              onChange={(e) =>
                updateState((p) => ({
                  ...p,
                  religious: { ...p.religious, arabicFontSize: Number(e.target.value) },
                }))
              }
              className="w-full accent-[#354438]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[#85877F] block">Reciter (Demo)</label>
            <select
              value={state.religious.reciter}
              onChange={(e) =>
                updateState((p) => ({
                  ...p,
                  religious: { ...p.religious, reciter: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-lg bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
            >
              {RECITERS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-center gap-2">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={state.religious.showTranslation}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    religious: { ...p.religious, showTranslation: e.target.checked },
                  }))
                }
                className="accent-[#354438]"
              />
              <span>Show Translation</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={state.religious.showTransliteration}
                onChange={(e) =>
                  updateState((p) => ({
                    ...p,
                    religious: { ...p.religious, showTransliteration: e.target.checked },
                  }))
                }
                className="accent-[#354438]"
              />
              <span>Show Transliteration</span>
            </label>
          </div>
        </div>
      )}

      {/* Bismillah Header */}
      {surah.hasBismillah && (
        <div className="text-center py-4">
          <p className="font-quran text-3xl text-[#354438] dark:text-[#C8B99F]">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      )}

      {/* Verses */}
      <div className="max-w-3xl mx-auto space-y-5">
        {surah.verses.map((verse, idx) => {
          const key = `${surah.number}:${verse.number}`;
          const bookmarked = state.bookmarks.verses.includes(key);
          const isCurrent = isPlaying && activeVerseIdx === idx;
          const translationText = verse.translations[state.religious.translation];

          return (
            <article
              key={key}
              className={`p-6 sm:p-8 rounded-3xl border transition-all ${
                isCurrent
                  ? 'bg-[#EEEAE0]/80 dark:bg-[#222F29] border-[#A88B65]'
                  : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36]'
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="px-2.5 py-1 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] text-[11px] font-medium tabular-nums text-[#354438] dark:text-[#C8B99F]">
                  {key}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => playVerseAt(idx)}
                    className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#354438] dark:text-[#C8B99F]"
                    aria-label={`Play verse ${verse.number}`}
                  >
                    <Play className="w-4 h-4" />
                  </button>
                  {verse.tafsir && (
                    <button
                      onClick={() => setTafsirVerse(verse)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-[#EEEAE0] dark:bg-[#222F29] text-[#354438] dark:text-[#C8B99F] hover:bg-[#354438] hover:text-[#F7F5EF] transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Tafsir
                    </button>
                  )}
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`${verse.arabic}\n${translationText} (${key})`);
                      showToast('Verse copied');
                    }}
                    className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#85877F]"
                    aria-label="Copy verse"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleVerseBookmark(key)}
                    className={`p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] ${
                      bookmarked ? 'text-[#A88B65]' : 'text-[#85877F]'
                    }`}
                    aria-label="Bookmark verse"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p
                className="font-quran text-right text-[#202E28] dark:text-[#F2EFE9]"
                style={{ fontSize: `${state.religious.arabicFontSize}px` }}
              >
                {verse.arabic}
              </p>

              {state.religious.showTransliteration && (
                <p className="mt-4 text-xs italic text-[#A88B65]">{verse.transliteration}</p>
              )}

              {state.religious.showTranslation && (
                <p
                  className={`mt-4 text-sm sm:text-base text-[#202E28]/80 dark:text-[#F2EFE9]/80 leading-relaxed ${
                    state.religious.translation === 'urdu' ? 'font-arabic text-right text-lg' : ''
                  }`}
                >
                  {translationText}
                </p>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Sticky Audio Player */}
      <div className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-64 md:right-8 z-30 max-w-3xl mx-auto">
        <div className="bg-[#202E28] text-[#F7F5EF] rounded-2xl px-4 py-3 shadow-xl border border-[#354438] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium truncate">
              {surah.nameEnglish} · Verse {surah.verses[activeVerseIdx]?.number}
            </p>
            <p className="text-[11px] text-[#C8B99F] truncate">{state.religious.reciter}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => playVerseAt(Math.max(0, activeVerseIdx - 1))}
              className="p-2 rounded-full hover:bg-white/10"
              aria-label="Previous verse"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              className="w-9 h-9 rounded-full bg-[#F7F5EF] text-[#202E28] flex items-center justify-center hover:bg-[#EEEAE0]"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              onClick={() =>
                playVerseAt(Math.min(surah.verses.length - 1, activeVerseIdx + 1))
              }
              className="p-2 rounded-full hover:bg-white/10"
              aria-label="Next verse"
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              onClick={() => setRepeatVerse((r) => !r)}
              className={`p-2 rounded-full ${
                repeatVerse ? 'text-[#C8B99F] bg-white/10' : 'text-white/50 hover:bg-white/10'
              }`}
              aria-label="Repeat verse"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tafsir Side Panel / Sheet */}
      {tafsirVerse?.tafsir && (
        <div
          className="fixed inset-0 z-50 bg-[#202E28]/50 flex items-end md:items-stretch md:justify-end"
          onClick={() => setTafsirVerse(null)}
        >
          <div
            className="w-full md:max-w-md bg-[#F7F5EF] dark:bg-[#1E2924] rounded-t-3xl md:rounded-none md:rounded-l-3xl p-6 overflow-y-auto max-h-[85vh] md:max-h-full space-y-5 border-l border-[#E5E1D8] dark:border-[#2E3D36]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-[#A88B65]">
                Tafsir · {surah.number}:{tafsirVerse.number}
              </span>
              <button
                onClick={() => setTafsirVerse(null)}
                className="p-2 rounded-full hover:bg-[#EEEAE0]"
                aria-label="Close Tafsir"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-quran text-2xl text-right leading-[2.2] bg-white dark:bg-[#222F29] p-4 rounded-2xl border border-[#E5E1D8] dark:border-[#2E3D36]">
              {tafsirVerse.arabic}
            </p>
            <div>
              <h3 className="font-serif-display text-2xl">{tafsirVerse.tafsir.title}</h3>
              <p className="text-xs text-[#A88B65] mt-1">{tafsirVerse.tafsir.source}</p>
            </div>
            <p className="text-sm leading-relaxed text-[#202E28]/85 dark:text-[#F2EFE9]/85">
              {tafsirVerse.tafsir.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
