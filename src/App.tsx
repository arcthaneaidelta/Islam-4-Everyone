import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store/AppContext';
import { LoadingScreen } from './components/animations/LoadingScreen';
import { ToastContainer } from './components/ui/ToastContainer';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/landing/LandingPage';
import { HomePage } from './pages/home/HomePage';
import { QuranLibraryPage } from './pages/quran/QuranLibraryPage';
import { QuranReaderPage } from './pages/quran/QuranReaderPage';
import { PrayerPage } from './pages/prayer/PrayerPage';
import { QiblaPage } from './pages/qibla/QiblaPage';
import { MasjidsPage } from './pages/masjids/MasjidsPage';
import { AssistantPage } from './pages/assistant/AssistantPage';
import { HadithPage } from './pages/hadith/HadithPage';
import { DuasPage } from './pages/duas/DuasPage';
import { RamadanPage } from './pages/ramadan/RamadanPage';
import { ZakahPage } from './pages/zakah/ZakahPage';
import { InheritancePage } from './pages/inheritance/InheritancePage';
import { GuidesPage } from './pages/guides/GuidesPage';
import { SettingsPage } from './pages/settings/SettingsPage';

const AppRoutes: React.FC = () => {
  const { state, updateState } = useApp();

  return (
    <>
      {!state.hasSeenLoader && (
        <LoadingScreen
          onComplete={() => updateState((p) => ({ ...p, hasSeenLoader: true }))}
        />
      )}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="quran" element={<QuranLibraryPage />} />
          <Route path="quran/reading" element={<QuranReaderPage />} />
          <Route path="prayer" element={<PrayerPage />} />
          <Route path="qibla" element={<QiblaPage />} />
          <Route path="masjids" element={<MasjidsPage />} />
          <Route path="assistant" element={<AssistantPage />} />
          <Route path="hadith" element={<HadithPage />} />
          <Route path="duas" element={<DuasPage />} />
          <Route path="ramadan" element={<RamadanPage />} />
          <Route path="zakah" element={<ZakahPage />} />
          <Route path="inheritance" element={<InheritancePage />} />
          <Route path="guides" element={<GuidesPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
