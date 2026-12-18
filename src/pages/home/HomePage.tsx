import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  MapPin,
  Sparkles,
  Moon,
  Calculator,
  Bookmark,
  Volume2,
  Copy,
  Bell,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { getCityById, getNextPrayerInfo, formatTimeDisplay } from '../../data/prayerData';
import { HADITHS } from '../../data/hadithData';
import { DUAS } from '../../data/duaData';
import { speakArabicDemo } from '../../utils/audioPlayer';

export const HomePage: React.FC = () => {
  const { state, updateState, toggleVerseBookmark, toggleDuaBookmark, toggleHadithBookmark, showToast } =
    useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const city = getCityById(state.profile.cityId);
  const prayerInfo = getNextPrayerInfo(city, now);
  const dailyDua = DUAS[0];
  const dailyHadith = HADITHS[2];

  const gregorianDate = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="space-y-8">
      {/* 8.1 Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
            {gregorianDate} · 9 Rajab 1448 AH (Demo)
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">
            Assalamu Alaikum, {state.profile.name}.
          </h1>
          <p className="text-[#85877F] mt-1">May your day be filled with peace.</p>
        </div>
        <Link
          to="/app/ramadan"
          className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-[#EEEAE0] dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs font-medium hover:border-[#354438] transition-colors"
        >
          <Moon className="w-3.5 h-3.5 text-[#A88B65]" />
          Ramadan 2027 Companion
        </Link>
      </div>

      {/* 8.2 Prayer Overview */}
      <section className="rounded-3xl bg-[#202E28] text-[#F7F5EF] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8B99F]">
              {city.name}, {city.country} · Demo Timings
            </p>
            <div className="flex items-baseline gap-3 mt-1">
              <h2 className="font-serif-display text-3xl">{prayerInfo.nextPrayer.name}</h2>
              <span className="text-sm text-[#C8B99F] tabular-nums">
                in {prayerInfo.countdown}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/app/qibla"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs transition-colors"
            >
              <Compass className="w-3.5 h-3.5" /> Qibla ({city.qiblaDegrees}°)
            </Link>
            <Link
              to="/app/prayer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7F5EF] text-[#202E28] text-xs font-medium hover:bg-[#EEEAE0] transition-colors"
            >
              Full Timetable
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {prayerInfo.prayers.map((p) => {
            const isNext = p.name === prayerInfo.nextPrayer.name;
            const adhanOn = state.notifications.adhan[p.name];
            return (
              <div
                key={p.name}
                className={`rounded-2xl p-4 border transition-colors ${
                  isNext
                    ? 'bg-[#354438] border-[#C8B99F]/60'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#C8B99F]">{p.name}</span>
                  <button
                    onClick={() => {
                      updateState((prev) => ({
                        ...prev,
                        notifications: {
                          ...prev.notifications,
                          adhan: {
                            ...prev.notifications.adhan,
                            [p.name]: !prev.notifications.adhan[p.name],
                          },
                        },
                      }));
                      showToast(`${p.name} Adhan ${adhanOn ? 'muted' : 'enabled'} (demo)`, 'info');
                    }}
                    className={`p-1 rounded-full ${adhanOn ? 'text-[#C8B99F]' : 'text-white/30'}`}
                    aria-label={`Toggle ${p.name} Adhan`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-lg font-medium tabular-nums mt-2">
                  {formatTimeDisplay(p.time, state.profile.timeFormat)}
                </p>
                <p className="text-[11px] text-white/60 mt-0.5">
                  {isNext ? 'Upcoming' : 'Scheduled'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8.7 Quick Access */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { to: '/app/quran', label: 'Read Quran', icon: BookOpen },
          { to: '/app/qibla', label: 'Find Qibla', icon: Compass },
          { to: '/app/masjids', label: 'Find Masjid', icon: MapPin },
          { to: '/app/assistant', label: 'Ask AI', icon: Sparkles },
          { to: '/app/ramadan', label: 'Ramadan', icon: Moon },
          { to: '/app/zakah', label: 'Zakah Calc', icon: Calculator },
        ].map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438] hover:-translate-y-0.5 transition-all text-center"
          >
            <div className="w-9 h-9 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] flex items-center justify-center text-[#354438] dark:text-[#C8B99F]">
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium">{label}</span>
          </Link>
        ))}
      </section>

      {/* 8.3 Daily Quran + 8.6 Personal Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white dark:bg-[#1E2924] rounded-3xl p-6 sm:p-8 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B65]">
              Daily Quran · Surah Ash-Sharh 94:5
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => speakArabicDemo('فَإِنَّ مَعَ الْعُسْرِ يُسْرًا')}
                className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#354438] dark:text-[#C8B99F]"
                aria-label="Play verse audio"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleVerseBookmark('94:5')}
                className={`p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] ${
                  state.bookmarks.verses.includes('94:5')
                    ? 'text-[#A88B65]'
                    : 'text-[#85877F]'
                }`}
                aria-label="Bookmark verse"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="font-quran text-3xl text-right leading-[2.3]">
            فَإِنَّ مَعَ الْعُسْرِ يُسْرًا
          </p>
          <p className="text-base text-[#202E28]/85 dark:text-[#F2EFE9]/85 leading-relaxed">
            “For indeed, with hardship [will be] ease.”
          </p>
          <Link
            to={`/app/quran/reading?surah=${state.lastRead.surahNumber}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#354438] dark:text-[#C8B99F] hover:gap-3 transition-all"
          >
            Continue Reading Quran <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 8.6 Personal Reflection Summary */}
        <div className="lg:col-span-4 bg-[#EEEAE0]/70 dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] flex flex-col justify-between space-y-5">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B65]">Your Space</span>
            <h3 className="font-serif-display text-2xl mt-1">Quiet Progress</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-[#222F29] rounded-2xl p-3.5 border border-[#E5E1D8] dark:border-[#2E3D36]">
              <p className="text-2xl font-serif-display tabular-nums">
                {state.bookmarks.verses.length}
              </p>
              <p className="text-xs text-[#85877F]">Saved Verses</p>
            </div>
            <div className="bg-white dark:bg-[#222F29] rounded-2xl p-3.5 border border-[#E5E1D8] dark:border-[#2E3D36]">
              <p className="text-2xl font-serif-display tabular-nums">
                {state.bookmarks.duas.length}
              </p>
              <p className="text-xs text-[#85877F]">Saved Duas</p>
            </div>
            <div className="bg-white dark:bg-[#222F29] rounded-2xl p-3.5 border border-[#E5E1D8] dark:border-[#2E3D36]">
              <p className="text-2xl font-serif-display tabular-nums">
                {state.ramadan.completedJuz.length}/30
              </p>
              <p className="text-xs text-[#85877F]">Juz Planned</p>
            </div>
            <div className="bg-white dark:bg-[#222F29] rounded-2xl p-3.5 border border-[#E5E1D8] dark:border-[#2E3D36]">
              <p className="text-2xl font-serif-display tabular-nums">
                {state.bookmarks.completedGuides.length}
              </p>
              <p className="text-xs text-[#85877F]">Guides Read</p>
            </div>
          </div>
        </div>
      </div>

      {/* 8.4 Daily Dua & 8.5 Daily Hadith */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 sm:p-7 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B65]">Daily Dua</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(`${dailyDua.arabic}\n${dailyDua.translation}`);
                  showToast('Dua copied to clipboard');
                }}
                className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] text-[#85877F]"
                aria-label="Copy Dua"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleDuaBookmark(dailyDua.id)}
                className={`p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] ${
                  state.bookmarks.duas.includes(dailyDua.id) ? 'text-[#A88B65]' : 'text-[#85877F]'
                }`}
                aria-label="Bookmark Dua"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>
          <p className="font-arabic text-2xl text-right leading-[2.1]">{dailyDua.arabic}</p>
          <p className="text-xs italic text-[#85877F]">{dailyDua.transliteration}</p>
          <p className="text-sm leading-relaxed">{dailyDua.translation}</p>
          <div className="flex items-center justify-between pt-2 border-t border-[#E5E1D8] dark:border-[#2E3D36] text-xs text-[#85877F]">
            <span>{dailyDua.source}</span>
            <Link to="/app/duas" className="text-[#354438] dark:text-[#C8B99F] font-medium">
              All Duas →
            </Link>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 sm:p-7 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[#A88B65]">Daily Hadith</span>
              <button
                onClick={() => toggleHadithBookmark(dailyHadith.id)}
                className={`p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#222F29] ${
                  state.bookmarks.hadiths.includes(dailyHadith.id)
                    ? 'text-[#A88B65]'
                    : 'text-[#85877F]'
                }`}
                aria-label="Save Hadith"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
            <p className="font-arabic text-xl text-right leading-[2]">{dailyHadith.arabic}</p>
            <p className="text-sm leading-relaxed">“{dailyHadith.english}”</p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#E5E1D8] dark:border-[#2E3D36] text-xs text-[#85877F]">
            <span>
              {dailyHadith.reference} · {dailyHadith.grade}
            </span>
            <Link to="/app/hadith" className="text-[#354438] dark:text-[#C8B99F] font-medium">
              Hadith Library →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
