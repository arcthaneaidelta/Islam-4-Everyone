import React, { useState } from 'react';
import { Printer, CheckCircle2, Circle, Bell } from 'lucide-react';
import { useApp, RamadanDailyChecklist } from '../../store/AppContext';
import { getCityById } from '../../data/prayerData';

const CHECKLIST_ITEMS: Array<{ key: keyof RamadanDailyChecklist; label: string; desc: string }> = [
  { key: 'quran', label: 'Quran Reading', desc: 'Daily portion with calm reflection' },
  { key: 'salah', label: 'Daily Salah & Taraweeh', desc: 'Five obligatory prayers & night prayer' },
  { key: 'dhikr', label: 'Morning & Evening Dhikr', desc: 'Moments of quiet remembrance' },
  { key: 'dua', label: 'Pre-Iftar Dua', desc: 'Supplication before breaking fast' },
  { key: 'charity', label: 'Charity / Kindness', desc: 'Sadaqah or a quiet act of service' },
  { key: 'reflection', label: 'Personal Reflection', desc: 'Gratitude and intention for tomorrow' },
];

export const RamadanPage: React.FC = () => {
  const { state, updateState, showToast } = useApp();
  const city = getCityById(state.profile.cityId);
  const [activeTab, setActiveTab] = useState<'planner' | 'timetable' | 'khatam'>('planner');

  const ramadanTarget = new Date('2027-02-08T00:00:00Z');
  const daysLeft = Math.max(
    0,
    Math.ceil((ramadanTarget.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  const toggleChecklist = (key: keyof RamadanDailyChecklist) => {
    updateState((prev) => ({
      ...prev,
      ramadan: {
        ...prev.ramadan,
        checklist: {
          ...prev.ramadan.checklist,
          [key]: !prev.ramadan.checklist[key],
        },
      },
    }));
  };

  const toggleJuz = (juz: number) => {
    updateState((prev) => {
      const exists = prev.ramadan.completedJuz.includes(juz);
      const completedJuz = exists
        ? prev.ramadan.completedJuz.filter((j) => j !== juz)
        : [...prev.ramadan.completedJuz, juz];
      return { ...prev, ramadan: { ...prev.ramadan, completedJuz } };
    });
  };

  const pagesPerDay = Math.ceil(604 / Math.max(1, state.ramadan.khatamDays));

  return (
    <div className="space-y-8">
      {/* Ramadan Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-[#202E28] text-[#F7F5EF] p-7 sm:p-10">
        <img
          src="/images/ramadan-evening.jpg"
          alt="Warm lantern-lit mosque courtyard"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C8B99F]">
              Ramadan 2027 · Demo Companion ({city.name})
            </span>
            <h1 className="font-serif-display text-3xl sm:text-5xl">
              Welcome to a month of reflection.
            </h1>
            <p className="text-sm text-[#F7F5EF]/80">
              All dates and Suhoor/Iftar timings are sample demonstration values. Actual Ramadan
              start depends on moon sighting.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#C8B99F]">Countdown</p>
              <p className="font-serif-display text-2xl tabular-nums mt-0.5">{daysLeft}d</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#C8B99F]">Suhoor</p>
              <p className="text-base font-medium tabular-nums mt-1.5">05:18 AM</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#C8B99F]">Iftar</p>
              <p className="text-base font-medium tabular-nums mt-1.5">06:01 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="inline-flex p-1 rounded-2xl bg-[#EEEAE0] dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36]">
        {[
          ['planner', 'Daily Planner'],
          ['khatam', 'Quran Khatam'],
          ['timetable', '30-Day Timetable'],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
              activeTab === id
                ? 'bg-white dark:bg-[#222F29] text-[#202E28] dark:text-[#F2EFE9] shadow-2xs'
                : 'text-[#85877F]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Daily Planner */}
      {activeTab === 'planner' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-3">
            <h2 className="font-serif-display text-2xl mb-2">Today&apos;s Routine</h2>
            {CHECKLIST_ITEMS.map((item) => {
              const checked = state.ramadan.checklist[item.key];
              return (
                <button
                  key={item.key}
                  onClick={() => toggleChecklist(item.key)}
                  className={`w-full flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-colors ${
                    checked
                      ? 'bg-[#EEEAE0]/70 dark:bg-[#222F29] border-[#354438]/40'
                      : 'border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]/30'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-5 h-5 text-[#354438] dark:text-[#9AA58F] shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#85877F] shrink-0" />
                  )}
                  <div>
                    <p className={`text-sm font-medium ${checked ? 'line-through opacity-70' : ''}`}>
                      {item.label}
                    </p>
                    <p className="text-xs text-[#85877F]">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#A88B65]">
                Daily Reflection Prompt
              </span>
              <p className="font-serif-display text-xl">
                What is one blessing from today that you rarely pause to thank Allah for?
              </p>
              <p className="text-xs text-[#85877F] leading-relaxed">
                “And if you should count the favors of Allah, you could not enumerate them.” —
                Surah An-Nahl (16:18)
              </p>
            </div>

            <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#A88B65]" />
                <h3 className="font-serif-display text-lg">Suhoor &amp; Iftar Reminders</h3>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Suhoor reminder ({state.notifications.suhoorReminderMins}m before)</span>
                <input
                  type="checkbox"
                  checked={state.notifications.ramadanReminders}
                  onChange={(e) =>
                    updateState((p) => ({
                      ...p,
                      notifications: { ...p.notifications, ramadanReminders: e.target.checked },
                    }))
                  }
                  className="accent-[#354438]"
                />
              </div>
              <button
                onClick={() =>
                  showToast('Demo reminder preview: Suhoor ends in 30 minutes (05:18 AM)', 'info')
                }
                className="w-full py-2.5 rounded-xl bg-[#EEEAE0] dark:bg-[#222F29] text-xs font-medium hover:bg-[#354438] hover:text-[#F7F5EF] transition-colors"
              >
                Preview Reminder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Khatam Planner */}
      {activeTab === 'khatam' && (
        <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 sm:p-8 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-display text-2xl">Quran Khatam Planner</h2>
              <p className="text-sm text-[#85877F] mt-1">
                Target: ~{pagesPerDay} pages per day ({Math.round((pagesPerDay / 5) * 10) / 10} pages
                after each Salah)
              </p>
            </div>
            <div className="flex gap-2">
              {[30, 20, 15].map((days) => (
                <button
                  key={days}
                  onClick={() =>
                    updateState((p) => ({ ...p, ramadan: { ...p.ramadan, khatamDays: days } }))
                  }
                  className={`px-4 py-2 rounded-full text-xs font-medium border ${
                    state.ramadan.khatamDays === days
                      ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                      : 'border-[#E5E1D8] dark:border-[#2E3D36]'
                  }`}
                >
                  {days} Days
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
              const done = state.ramadan.completedJuz.includes(juz);
              return (
                <button
                  key={juz}
                  onClick={() => toggleJuz(juz)}
                  className={`py-3 rounded-xl text-xs font-medium tabular-nums border transition-colors ${
                    done
                      ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                      : 'bg-[#F7F5EF] dark:bg-[#222F29] border-[#E5E1D8] dark:border-[#2E3D36]'
                  }`}
                >
                  Juz {juz}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Monthly Timetable */}
      {activeTab === 'timetable' && (
        <div className="bg-white dark:bg-[#1E2924] rounded-3xl border border-[#E5E1D8] dark:border-[#2E3D36] overflow-hidden">
          <div className="p-5 flex items-center justify-between border-b border-[#E5E1D8] dark:border-[#2E3D36]">
            <div>
              <h2 className="font-serif-display text-xl">
                Ramadan Timetable · {city.name} (Demo)
              </h2>
              <p className="text-xs text-[#85877F]">Illustrative 10-day preview sample</p>
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] text-xs font-medium hover:bg-[#354438] hover:text-[#F7F5EF] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print Timetable
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#EEEAE0]/60 dark:bg-[#222F29] text-xs uppercase tracking-wider text-[#85877F]">
                <tr>
                  <th className="px-5 py-3">Day</th>
                  <th className="px-5 py-3">Suhoor Ends</th>
                  <th className="px-5 py-3">Fajr</th>
                  <th className="px-5 py-3">Iftar / Maghrib</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E1D8] dark:divide-[#2E3D36] tabular-nums">
                {Array.from({ length: 10 }, (_, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3.5 font-medium">Ramadan {i + 1}</td>
                    <td className="px-5 py-3.5">05:{String(18 - Math.floor(i / 2)).padStart(2, '0')} AM</td>
                    <td className="px-5 py-3.5">05:{String(28 - Math.floor(i / 2)).padStart(2, '0')} AM</td>
                    <td className="px-5 py-3.5">06:{String(1 + Math.floor(i / 2)).padStart(2, '0')} PM</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
