import React, { useState, useEffect } from 'react';
import { MapPin, Bell, BellOff, SlidersHorizontal, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp, CalculationMethod } from '../../store/AppContext';
import { getCityById, getNextPrayerInfo, formatTimeDisplay } from '../../data/prayerData';
import { LocationModal } from '../../components/modals/LocationModal';

const METHODS: CalculationMethod[] = [
  'Umm al-Qura',
  'Muslim World League',
  'Egyptian General Authority',
  'Karachi',
  'ISNA',
];

export const PrayerPage: React.FC = () => {
  const { state, updateState, showToast } = useApp();
  const [now, setNow] = useState(() => new Date());
  const [locationOpen, setLocationOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const city = getCityById(state.profile.cityId);
  const info = getNextPrayerInfo(city, now);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
            Salah Timings · Demo Schedule
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">
            {city.name}, {city.country}
          </h1>
          <p className="text-sm text-[#85877F] mt-1">
            {now.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}{' '}
            · 9 Rajab 1448 AH (Demo)
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setLocationOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs font-medium hover:border-[#354438]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#A88B65]" /> Change City
          </button>
          <Link
            to="/app/qibla"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#354438] text-[#F7F5EF] text-xs font-medium hover:bg-[#202E28]"
          >
            <Compass className="w-3.5 h-3.5" /> Qibla Compass
          </Link>
        </div>
      </div>

      {/* Main Countdown Card */}
      <div className="rounded-3xl bg-[#202E28] text-[#F7F5EF] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8B99F]">Next Prayer</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl mt-1">{info.nextPrayer.name}</h2>
          <p className="text-sm text-[#F7F5EF]/75 mt-2">
            Scheduled at{' '}
            <span className="tabular-nums font-medium text-white">
              {formatTimeDisplay(info.nextPrayer.time, state.profile.timeFormat)}
            </span>{' '}
            · {state.religious.calculationMethod}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8B99F]">Time Remaining</p>
          <p className="font-serif-display text-4xl sm:text-5xl tabular-nums mt-1">
            {info.countdown}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Vertical Timetable */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1E2924] rounded-3xl border border-[#E5E1D8] dark:border-[#2E3D36] divide-y divide-[#E5E1D8] dark:divide-[#2E3D36] overflow-hidden">
          {info.prayers.map((p) => {
            const isNext = p.name === info.nextPrayer.name;
            const adhanOn = state.notifications.adhan[p.name];
            return (
              <div
                key={p.name}
                className={`flex items-center justify-between px-6 py-5 ${
                  isNext ? 'bg-[#EEEAE0]/70 dark:bg-[#222F29]' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      isNext ? 'bg-[#354438] dark:bg-[#C8B99F]' : 'bg-[#E5E1D8] dark:bg-[#2E3D36]'
                    }`}
                  />
                  <div>
                    <p className="font-medium text-base">{p.name}</p>
                    {isNext && (
                      <p className="text-[11px] uppercase tracking-wider text-[#A88B65]">
                        Upcoming Prayer
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-lg font-medium tabular-nums">
                    {formatTimeDisplay(p.time, state.profile.timeFormat)}
                  </span>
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
                      showToast(
                        `${p.name} Adhan reminder ${adhanOn ? 'disabled' : 'enabled'} (demo)`,
                        'info'
                      );
                    }}
                    className={`p-2 rounded-full border transition-colors ${
                      adhanOn
                        ? 'border-[#354438]/30 text-[#354438] dark:text-[#C8B99F] bg-[#EEEAE0]/50 dark:bg-[#222F29]'
                        : 'border-[#E5E1D8] dark:border-[#2E3D36] text-[#85877F]'
                    }`}
                    aria-label={`Toggle ${p.name} Adhan`}
                  >
                    {adhanOn ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Calculation Preferences */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#A88B65]" />
            <h3 className="font-serif-display text-xl">Calculation Preferences</h3>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <label className="text-xs text-[#85877F] block mb-1.5">Calculation Method</label>
              <select
                value={state.religious.calculationMethod}
                onChange={(e) => {
                  updateState((p) => ({
                    ...p,
                    religious: {
                      ...p.religious,
                      calculationMethod: e.target.value as CalculationMethod,
                    },
                  }));
                  showToast(`Method updated to ${e.target.value}`, 'info');
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
              >
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-[#85877F] block mb-1.5">Asr Juristic Method</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Standard', 'Hanafi'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() =>
                      updateState((p) => ({
                        ...p,
                        religious: { ...p.religious, asrMethod: m },
                      }))
                    }
                    className={`py-2 rounded-xl text-xs font-medium border transition-colors ${
                      state.religious.asrMethod === m
                        ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                        : 'border-[#E5E1D8] dark:border-[#2E3D36]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-[#85877F] block mb-1.5">Time Format</label>
              <div className="grid grid-cols-2 gap-2">
                {(['12h', '24h'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() =>
                      updateState((p) => ({
                        ...p,
                        profile: { ...p.profile, timeFormat: fmt },
                      }))
                    }
                    className={`py-2 rounded-xl text-xs font-medium border transition-colors ${
                      state.profile.timeFormat === fmt
                        ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                        : 'border-[#E5E1D8] dark:border-[#2E3D36]'
                    }`}
                  >
                    {fmt === '12h' ? '12-Hour' : '24-Hour'}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E1D8] dark:border-[#2E3D36]">
              <button
                onClick={() =>
                  showToast(`Sample Adhan alert: ${info.nextPrayer.name} time in ${city.name}`, 'info')
                }
                className="w-full py-2.5 rounded-xl bg-[#EEEAE0] dark:bg-[#222F29] text-xs font-medium hover:bg-[#354438] hover:text-[#F7F5EF] transition-colors"
              >
                Preview Sample Adhan Notification
              </button>
              <p className="text-[11px] text-[#85877F] mt-3 leading-relaxed">
                Note: Displayed prayer times are curated demonstration values for preview purposes
                and should not replace verified local mosque timetables.
              </p>
            </div>
          </div>
        </div>
      </div>

      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </div>
  );
};
