import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp, FiqhSchool, ThemeMode, QuranTranslationId } from '../../store/AppContext';
import { CITIES } from '../../data/prayerData';

const FIQH_LIST: FiqhSchool[] = ['Hanafi', "Shafi'i", 'Maliki', 'Hanbali', 'Not specified'];

export const SettingsPage: React.FC = () => {
  const { state, updateState, resetDemo, showToast } = useApp();

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">Personalisation</span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Settings &amp; Preferences</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Personalise NOOR to your Fiqh school, location, reading style, and appearance. All
          selections persist locally in your browser.
        </p>
      </div>

      {/* Profile */}
      <section className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
        <h2 className="font-serif-display text-xl">Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="text-xs text-[#85877F] block mb-1">Display Name</label>
            <input
              type="text"
              value={state.profile.name}
              onChange={(e) =>
                updateState((p) => ({
                  ...p,
                  profile: { ...p.profile, name: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
            />
          </div>
          <div>
            <label className="text-xs text-[#85877F] block mb-1">Location</label>
            <select
              value={state.profile.cityId}
              onChange={(e) =>
                updateState((p) => ({
                  ...p,
                  profile: { ...p.profile, cityId: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
            >
              {CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}, {c.country}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Religious Preferences */}
      <section className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
        <h2 className="font-serif-display text-xl">Religious Preferences</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="text-xs text-[#85877F] block mb-1">Fiqh School</label>
            <select
              value={state.religious.fiqh}
              onChange={(e) => {
                updateState((p) => ({
                  ...p,
                  religious: { ...p.religious, fiqh: e.target.value as FiqhSchool },
                }));
                showToast(`Fiqh preference updated to ${e.target.value}`);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
            >
              {FIQH_LIST.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-[#85877F] block mb-1">Quran Translation</label>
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
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36]"
            >
              <option value="english">English (Saheeh Intl.)</option>
              <option value="simple">Simple English</option>
              <option value="urdu">Urdu (اردو)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
        <h2 className="font-serif-display text-xl">Appearance</h2>
        <div className="grid grid-cols-3 gap-3">
          {(['light', 'dark', 'reading'] as ThemeMode[]).map((t) => (
            <button
              key={t}
              onClick={() => {
                updateState((p) => ({
                  ...p,
                  appearance: { ...p.appearance, theme: t },
                }));
                showToast(`Theme set to ${t}`, 'info');
              }}
              className={`py-3 rounded-xl text-xs font-medium capitalize border transition-colors ${
                state.appearance.theme === t
                  ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                  : 'border-[#E5E1D8] dark:border-[#2E3D36]'
              }`}
            >
              {t} Theme
            </button>
          ))}
        </div>
      </section>

      {/* Reset Demo */}
      <section className="bg-[#EEEAE0]/70 dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-medium text-sm">Reset Demonstration State</h3>
          <p className="text-xs text-[#85877F] mt-0.5">
            Restore Ahmed&apos;s default Jeddah profile, bookmarks, and planner state.
          </p>
        </div>
        <button
          onClick={resetDemo}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs font-medium hover:border-[#354438] self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Demo
        </button>
      </section>
    </div>
  );
};
