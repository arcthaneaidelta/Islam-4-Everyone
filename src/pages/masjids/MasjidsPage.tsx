import React, { useState } from 'react';
import { MapPin, Navigation, X, Search } from 'lucide-react';
import { MASJIDS, MasjidItem } from '../../data/masjidData';

export const MasjidsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({
    jummah: false,
    womensArea: false,
    wheelchair: false,
    wudu: false,
  });
  const [selected, setSelected] = useState<MasjidItem>(MASJIDS[0]);
  const [directionsOpen, setDirectionsOpen] = useState(false);

  const filtered = MASJIDS.filter((m) => {
    if (query && !m.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (filters.jummah && !m.facilities.jummah) return false;
    if (filters.womensArea && !m.facilities.womensArea) return false;
    if (filters.wheelchair && !m.facilities.wheelchair) return false;
    if (filters.wudu && !m.facilities.wudu) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
          Nearby Mosques · Illustrative Demo Map
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Masjid Finder</h1>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#85877F] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mosques..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm focus:outline-none focus:border-[#354438]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ['jummah', 'Jummah'],
            ['womensArea', "Women's Area"],
            ['wheelchair', 'Wheelchair'],
            ['wudu', 'Wudu'],
          ].map(([key, label]) => {
            const active = filters[key as keyof typeof filters];
            return (
              <button
                key={key}
                onClick={() =>
                  setFilters((f) => ({ ...f, [key]: !f[key as keyof typeof filters] }))
                }
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                    : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Illustrative Architectural Map */}
        <div className="lg:col-span-7 relative h-[360px] lg:h-[480px] rounded-3xl bg-[#EEEAE0] dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] overflow-hidden bg-arch-pattern">
          <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#222F29]/90 text-[11px] text-[#85877F] border border-[#E5E1D8] dark:border-[#2E3D36]">
            Illustrative Demonstration Map · Jeddah
          </div>

          {/* Subtle stylized road lines */}
          <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 10 20 Q 45 35 90 25" stroke="#354438" strokeWidth="0.6" fill="none" />
            <path d="M 15 75 Q 50 55 85 80" stroke="#354438" strokeWidth="0.6" fill="none" />
            <path d="M 30 5 L 42 95" stroke="#A88B65" strokeWidth="0.5" fill="none" />
            <path d="M 65 5 L 60 95" stroke="#A88B65" strokeWidth="0.5" fill="none" />
          </svg>

          {filtered.map((m) => {
            const isSel = selected.id === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelected(m)}
                style={{ left: `${m.mapPos.x}%`, top: `${m.mapPos.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium shadow-md transition-all ${
                  isSel
                    ? 'bg-[#354438] text-[#F7F5EF] scale-110 z-20'
                    : 'bg-white dark:bg-[#222F29] text-[#202E28] dark:text-[#F2EFE9] hover:scale-105 z-10'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#A88B65]" />
                <span className="hidden sm:inline">{m.name}</span>
              </button>
            );
          })}
        </div>

        {/* List & Selected Detail */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
            {filtered.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelected(m)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  selected.id === m.id
                    ? 'bg-[#EEEAE0]/80 dark:bg-[#222F29] border-[#354438]'
                    : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-sm">{m.name}</h3>
                  <span className="text-xs text-[#A88B65] tabular-nums">{m.distanceKm} km</span>
                </div>
                <p className="text-xs text-[#85877F] mt-0.5">{m.address}</p>
                <p className="text-[11px] text-[#354438] dark:text-[#9AA58F] mt-1.5">
                  {m.nextIqamah}
                </p>
              </button>
            ))}
          </div>

          {/* Selected Mosque Detail Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] space-y-3">
            <h3 className="font-serif-display text-xl">{selected.name}</h3>
            <p className="text-xs text-[#85877F] leading-relaxed">{selected.description}</p>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {selected.facilities.jummah && (
                <span className="px-2.5 py-1 rounded-full bg-[#EEEAE0] dark:bg-[#222F29]">
                  Jummah: {selected.jummahTimes.join(', ')}
                </span>
              )}
              {selected.facilities.womensArea && (
                <span className="px-2.5 py-1 rounded-full bg-[#EEEAE0] dark:bg-[#222F29]">
                  Women&apos;s Area
                </span>
              )}
              {selected.facilities.wheelchair && (
                <span className="px-2.5 py-1 rounded-full bg-[#EEEAE0] dark:bg-[#222F29]">
                  Accessible
                </span>
              )}
            </div>
            <button
              onClick={() => setDirectionsOpen(true)}
              className="w-full py-2.5 rounded-full bg-[#354438] text-[#F7F5EF] text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#202E28]"
            >
              <Navigation className="w-3.5 h-3.5" /> Directions (Demo)
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Directions Modal */}
      {directionsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#202E28]/50 flex items-center justify-center p-4"
          onClick={() => setDirectionsOpen(false)}
        >
          <div
            className="max-w-sm w-full bg-[#F7F5EF] dark:bg-[#1E2924] rounded-2xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif-display text-xl">Directions Preview</h3>
              <button onClick={() => setDirectionsOpen(false)} className="p-1 text-[#85877F]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm font-medium">{selected.name}</p>
            <p className="text-xs text-[#85877F]">{selected.address}</p>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs space-y-1">
              <p>Estimated distance: {selected.distanceKm} km (demo)</p>
              <p>Estimated drive: {Math.max(4, Math.round(selected.distanceKm * 3))} mins</p>
            </div>
            <button
              onClick={() => setDirectionsOpen(false)}
              className="w-full py-2.5 rounded-full bg-[#354438] text-[#F7F5EF] text-xs font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
