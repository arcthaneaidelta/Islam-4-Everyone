import React, { useState } from 'react';
import { RotateCcw, MapPin } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { getCityById } from '../../data/prayerData';
import { LocationModal } from '../../components/modals/LocationModal';

export const QiblaPage: React.FC = () => {
  const { state, showToast } = useApp();
  const city = getCityById(state.profile.cityId);
  const [heading, setHeading] = useState(0);
  const [calibrating, setCalibrating] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  const relativeQibla = (city.qiblaDegrees - heading + 360) % 360;
  const aligned = relativeQibla < 8 || relativeQibla > 352;

  const handleCalibrate = () => {
    setCalibrating(true);
    setTimeout(() => {
      setHeading(0);
      setCalibrating(false);
      showToast('Simulated compass calibrated', 'info');
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 text-center">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
          Simulated Qibla Compass
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Qibla Direction</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Rotate the slider below to explore the direction toward the Kaaba in Makkah.
        </p>
      </div>

      {/* Large Circular Compass */}
      <div className="flex flex-col items-center">
        <div
          className={`relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-[#202E28] border-4 transition-colors duration-300 shadow-2xl flex items-center justify-center ${
            aligned ? 'border-[#C8B99F]' : 'border-[#354438]'
          }`}
        >
          {/* Rotating Compass Dial */}
          <div
            className={`absolute inset-4 rounded-full border border-[#F7F5EF]/20 transition-transform duration-300 ${
              calibrating ? 'animate-spin' : ''
            }`}
            style={{ transform: `rotate(${-heading}deg)` }}
          >
            <span className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-semibold text-[#C8B99F]">
              N
            </span>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-[#F7F5EF]/60">
              S
            </span>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#F7F5EF]/60">
              E
            </span>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#F7F5EF]/60">
              W
            </span>

            {/* Qibla Pointer */}
            <div
              className="absolute inset-0 flex justify-center"
              style={{ transform: `rotate(${city.qiblaDegrees}deg)` }}
            >
              <div className="flex flex-col items-center pt-7">
                <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[16px] border-b-[#C8B99F]" />
                <div className="w-[2px] h-16 bg-gradient-to-b from-[#C8B99F] to-transparent" />
              </div>
            </div>
          </div>

          {/* Minimal Kaaba-inspired centre symbol */}
          <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#151E1A] border border-[#C8B99F]/60 flex flex-col items-center justify-center shadow-lg">
            <div className="w-7 h-7 bg-[#202E28] border border-[#C8B99F] rounded-xs relative">
              <div className="absolute top-1.5 inset-x-0 h-[2px] bg-[#C8B99F]" />
            </div>
          </div>
        </div>

        {/* Interactive Rotation Slider */}
        <div className="w-full max-w-sm mt-8 space-y-2">
          <div className="flex justify-between text-xs text-[#85877F]">
            <span>Simulated Device Heading</span>
            <span className="tabular-nums font-medium text-[#202E28] dark:text-[#F2EFE9]">
              {heading}°
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={359}
            value={heading}
            onChange={(e) => setHeading(Number(e.target.value))}
            aria-label="Rotate simulated compass"
            className="w-full accent-[#354438]"
          />
          <p className="text-xs text-[#A88B65]">
            {aligned
              ? 'Aligned with Qibla direction (Demo)'
              : 'Rotate your device or drag slider to explore the direction.'}
          </p>
        </div>
      </div>

      {/* Bearing Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36]">
          <p className="text-xs text-[#85877F]">Selected City</p>
          <button
            onClick={() => setLocationOpen(true)}
            className="mt-1 inline-flex items-center gap-1.5 font-medium text-sm hover:text-[#354438]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#A88B65]" />
            {city.name}
          </button>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36]">
          <p className="text-xs text-[#85877F]">Qibla Bearing</p>
          <p className="mt-1 font-medium text-sm tabular-nums">
            {city.qiblaDegrees}° · {city.qiblaDirectionLabel}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] flex items-center justify-between">
          <div>
            <p className="text-xs text-[#85877F]">Status</p>
            <p className="mt-1 font-medium text-sm">Simulated Demo</p>
          </div>
          <button
            onClick={handleCalibrate}
            className="p-2 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] hover:bg-[#354438] hover:text-[#F7F5EF] transition-colors"
            aria-label="Calibrate compass"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </div>
  );
};
