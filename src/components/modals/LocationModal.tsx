import React, { useState, useEffect } from 'react';
import { X, Search, MapPin, Check } from 'lucide-react';
import { CITIES } from '../../data/prayerData';
import { useApp } from '../../store/AppContext';

interface LocationModalProps {
  open: boolean;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({ open, onClose }) => {
  const { state, setCity, showToast } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end md:items-center justify-center bg-[#202E28]/50 backdrop-blur-xs p-0 md:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Select Location"
    >
      <div
        className="w-full md:max-w-md bg-[#F7F5EF] dark:bg-[#1E2924] rounded-t-2xl md:rounded-2xl border border-[#E5E1D8] dark:border-[#2E3D36] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E1D8] dark:border-[#2E3D36]">
          <div>
            <h3 className="font-serif-display text-lg text-[#202E28] dark:text-[#F2EFE9]">
              Select Location
            </h3>
            <p className="text-xs text-[#85877F]">
              Updates demonstration prayer timings &amp; Qibla direction
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EEEAE0] dark:hover:bg-[#2E3D36] text-[#85877F] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#85877F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city or country..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm focus:outline-none focus:border-[#354438]"
              autoFocus
            />
          </div>

          <div className="mt-3 max-h-72 overflow-y-auto divide-y divide-[#E5E1D8]/60 dark:divide-[#2E3D36]/60">
            {filtered.map((city) => {
              const selected = city.id === state.profile.cityId;
              return (
                <button
                  key={city.id}
                  onClick={() => {
                    setCity(city.id);
                    showToast(`Location updated to ${city.name}`);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-3 text-left hover:bg-[#EEEAE0]/70 dark:hover:bg-[#222F29] rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#A88B65]" />
                    <div>
                      <div className="text-sm font-medium text-[#202E28] dark:text-[#F2EFE9]">
                        {city.name}
                      </div>
                      <div className="text-xs text-[#85877F]">{city.country}</div>
                    </div>
                  </div>
                  {selected && <Check className="w-4 h-4 text-[#354438] dark:text-[#9AA58F]" />}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="py-6 text-center text-sm text-[#85877F]">No matching cities found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
