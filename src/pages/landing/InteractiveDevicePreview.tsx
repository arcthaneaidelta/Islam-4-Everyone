import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, Sparkles, Moon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type TabKey = 'quran' | 'prayer' | 'assistant' | 'ramadan';

const TABS: Array<{ key: TabKey; label: string; icon: React.ReactNode; route: string; summary: string }> = [
  {
    key: 'quran',
    label: 'Quran',
    icon: <BookOpen className="w-4 h-4" />,
    route: '/app/quran',
    summary: 'Calm, distraction-free Arabic typography with translations, Tafsir, and audio recitation.',
  },
  {
    key: 'prayer',
    label: 'Prayer',
    icon: <Clock className="w-4 h-4" />,
    route: '/app/prayer',
    summary: 'Clear daily prayer schedules, Adhan preferences, Qibla direction, and nearby mosques.',
  },
  {
    key: 'assistant',
    label: 'Assistant',
    icon: <Sparkles className="w-4 h-4" />,
    route: '/app/assistant',
    summary: 'Thoughtful Islamic learning companion with sourced references and Fiqh awareness.',
  },
  {
    key: 'ramadan',
    label: 'Ramadan',
    icon: <Moon className="w-4 h-4" />,
    route: '/app/ramadan',
    summary: 'A serene Ramadan companion for Suhoor, Iftar, Khatam planning, and daily reflection.',
  },
];

export const InteractiveDevicePreview: React.FC = () => {
  const [active, setActive] = useState<TabKey>('quran');
  const currentTab = TABS.find((t) => t.key === active)!;

  return (
    <section className="py-24 px-6 bg-[#EEEAE0]/60 dark:bg-[#1E2924]/60 border-y border-[#E5E1D8] dark:border-[#2E3D36]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Explanatory Column */}
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65] font-medium">
            Interactive Preview
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#202E28] dark:text-[#F2EFE9] leading-tight">
            One calm ecosystem, designed for every screen.
          </h2>
          <p className="text-[#85877F] text-base leading-relaxed max-w-lg">
            Switch between core modules to preview how NOOR brings reading, prayer, learning, and
            Ramadan together in a single cohesive interface.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 pt-2">
            {TABS.map((tab) => {
              const isActive = active === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all border text-left ${
                    isActive
                      ? 'bg-[#354438] text-[#F7F5EF] border-[#354438] shadow-sm'
                      : 'bg-white/80 dark:bg-[#222F29] text-[#202E28] dark:text-[#F2EFE9] border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]/40'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <p className="text-sm text-[#202E28]/80 dark:text-[#F2EFE9]/80 mb-4">
              {currentTab.summary}
            </p>
            <Link
              to={currentTab.route}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#354438] dark:text-[#C8B99F] hover:gap-3 transition-all"
            >
              Open {currentTab.label} in App <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Interactive Smartphone Mockup */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[320px] rounded-[42px] bg-[#202E28] p-3 shadow-2xl border border-[#354438]">
            {/* Notch */}
            <div className="mx-auto w-24 h-5 bg-[#151E1A] rounded-full mb-2" />
            {/* Screen */}
            <div className="bg-[#F7F5EF] text-[#202E28] rounded-[30px] h-[510px] overflow-hidden flex flex-col">
              {/* Top status */}
              <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-[#E5E1D8]">
                <span className="font-serif-display text-sm tracking-widest text-[#354438]">NOOR</span>
                <span className="text-[11px] text-[#85877F] uppercase tracking-wider">
                  {currentTab.label}
                </span>
              </div>

              <div className="flex-1 p-5 overflow-hidden relative">
                <AnimatePresence mode="wait">
                  {active === 'quran' && (
                    <motion.div
                      key="quran"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-4"
                    >
                      <div className="text-center pb-3 border-b border-[#E5E1D8]">
                        <p className="text-[11px] uppercase tracking-widest text-[#A88B65]">
                          Surah Al-Fatihah · 1
                        </p>
                        <p className="font-quran text-2xl text-[#202E28] mt-1">الفاتحة</p>
                      </div>
                      <div className="bg-white rounded-2xl p-4 border border-[#E5E1D8] space-y-3">
                        <p className="font-quran text-xl text-right leading-[2.3] text-[#202E28]">
                          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                        <p className="text-xs text-[#85877F] leading-relaxed">
                          In the name of Allah, the Entirely Merciful, the Especially Merciful.
                        </p>
                      </div>
                      <div className="bg-white rounded-2xl p-4 border border-[#E5E1D8] space-y-3">
                        <p className="font-quran text-xl text-right leading-[2.3] text-[#202E28]">
                          الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
                        </p>
                        <p className="text-xs text-[#85877F] leading-relaxed">
                          [All] praise is [due] to Allah, Lord of the worlds —
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {active === 'prayer' && (
                    <motion.div
                      key="prayer"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      <div className="bg-[#354438] text-[#F7F5EF] rounded-2xl p-4">
                        <p className="text-[10px] uppercase tracking-widest text-[#C8B99F]">
                          Jeddah · Demo Schedule
                        </p>
                        <div className="flex items-baseline justify-between mt-1">
                          <span className="font-serif-display text-2xl">Maghrib</span>
                          <span className="text-sm tabular-nums text-[#C8B99F]">06:01 PM</span>
                        </div>
                      </div>
                      {[
                        ['Fajr', '05:28 AM', false],
                        ['Dhuhr', '12:24 PM', false],
                        ['Asr', '03:39 PM', false],
                        ['Maghrib', '06:01 PM', true],
                        ['Isha', '07:31 PM', false],
                      ].map(([name, time, highlight]) => (
                        <div
                          key={String(name)}
                          className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs ${
                            highlight
                              ? 'bg-[#EEEAE0] border border-[#A88B65]/40 font-medium text-[#202E28]'
                              : 'bg-white border border-[#E5E1D8] text-[#85877F]'
                          }`}
                        >
                          <span>{name}</span>
                          <span className="tabular-nums">{time}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {active === 'assistant' && (
                    <motion.div
                      key="assistant"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      <div className="text-[11px] text-[#A88B65] uppercase tracking-widest">
                        NOOR AI · Hanafi Preference
                      </div>
                      <div className="ml-6 bg-[#354438] text-[#F7F5EF] rounded-2xl rounded-tr-sm p-3 text-xs leading-relaxed">
                        What are the conditions of Salah?
                      </div>
                      <div className="mr-4 bg-white border border-[#E5E1D8] rounded-2xl rounded-tl-sm p-3.5 text-xs text-[#202E28] leading-relaxed space-y-2">
                        <p>
                          Essential conditions include ritual purity (Wudu), clean clothing and
                          place, covering the Awrah, entering the prayer time, facing Qibla, and
                          sincere intention.
                        </p>
                        <div className="pt-2 border-t border-[#E5E1D8] text-[10px] text-[#85877F]">
                          Ref: Quran 4:103 · Sahih al-Bukhari 135
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {active === 'ramadan' && (
                    <motion.div
                      key="ramadan"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      <div className="bg-[#202E28] text-[#F7F5EF] rounded-2xl p-4 space-y-2">
                        <p className="text-[10px] uppercase tracking-widest text-[#C8B99F]">
                          Ramadan 2027 · Demo Preview
                        </p>
                        <p className="font-serif-display text-xl">A month to reconnect</p>
                        <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                          <div className="bg-white/10 rounded-lg p-2">
                            <span className="text-[10px] text-[#C8B99F] block">Suhoor ends</span>
                            <span className="tabular-nums font-medium">05:18 AM</span>
                          </div>
                          <div className="bg-white/10 rounded-lg p-2">
                            <span className="text-[10px] text-[#C8B99F] block">Iftar</span>
                            <span className="tabular-nums font-medium">06:01 PM</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white border border-[#E5E1D8] rounded-2xl p-4 space-y-2">
                        <p className="text-xs font-medium text-[#202E28]">Daily Reflection</p>
                        <p className="text-[11px] text-[#85877F] leading-relaxed">
                          “Indeed, with hardship comes ease.” — Surah Ash-Sharh (94:6)
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
