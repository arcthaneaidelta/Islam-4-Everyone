import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type FiqhSchool = 'Hanafi' | "Shafi'i" | 'Maliki' | 'Hanbali' | 'Not specified';
export type ThemeMode = 'light' | 'dark' | 'reading';
export type QuranTranslationId = 'english' | 'simple' | 'urdu';
export type CalculationMethod =
  | 'Umm al-Qura'
  | 'Muslim World League'
  | 'Egyptian General Authority'
  | 'Karachi'
  | 'ISNA';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'info' | 'success';
}

export interface RamadanDailyChecklist {
  quran: boolean;
  salah: boolean;
  dhikr: boolean;
  dua: boolean;
  charity: boolean;
  reflection: boolean;
}

export interface AppState {
  profile: {
    name: string;
    language: 'English' | 'العربية' | 'اردو';
    cityId: string;
    timeFormat: '12h' | '24h';
  };
  religious: {
    fiqh: FiqhSchool;
    calculationMethod: CalculationMethod;
    asrMethod: 'Standard' | 'Hanafi';
    highLatitude: 'Middle of Night' | 'One Seventh' | 'Angle Based';
    translation: QuranTranslationId;
    reciter: string;
    arabicFontSize: number;
    arabicFont: 'Amiri Quran' | 'Noto Naskh Arabic';
    showTranslation: boolean;
    showTransliteration: boolean;
  };
  appearance: {
    theme: ThemeMode;
    fontSize: 'sm' | 'md' | 'lg';
    reducedMotion: boolean;
  };
  notifications: {
    prayerReminders: boolean;
    adhan: {
      Fajr: boolean;
      Dhuhr: boolean;
      Asr: boolean;
      Maghrib: boolean;
      Isha: boolean;
    };
    ramadanReminders: boolean;
    suhoorReminderMins: number;
    iftarReminderMins: number;
    dailyQuran: boolean;
    dailyDua: boolean;
    dailyHadith: boolean;
  };
  bookmarks: {
    verses: string[]; // e.g., "1:1", "2:255"
    hadiths: string[];
    duas: string[];
    readDuas: string[];
    completedGuides: string[];
  };
  lastRead: {
    surahNumber: number;
    verseNumber: number;
  };
  ramadan: {
    khatamDays: number;
    completedJuz: number[];
    checklist: RamadanDailyChecklist;
    savedReflections: string[];
  };
  demoTooltipDismissed: boolean;
  hasSeenLoader: boolean;
}

export const DEFAULT_APP_STATE: AppState = {
  profile: {
    name: 'Ahmed',
    language: 'English',
    cityId: 'jeddah',
    timeFormat: '12h',
  },
  religious: {
    fiqh: 'Hanafi',
    calculationMethod: 'Umm al-Qura',
    asrMethod: 'Hanafi',
    highLatitude: 'Angle Based',
    translation: 'english',
    reciter: 'Mishary Rashid Alafasy',
    arabicFontSize: 30,
    arabicFont: 'Amiri Quran',
    showTranslation: true,
    showTransliteration: false,
  },
  appearance: {
    theme: 'light',
    fontSize: 'md',
    reducedMotion: false,
  },
  notifications: {
    prayerReminders: true,
    adhan: {
      Fajr: true,
      Dhuhr: true,
      Asr: true,
      Maghrib: true,
      Isha: true,
    },
    ramadanReminders: true,
    suhoorReminderMins: 30,
    iftarReminderMins: 15,
    dailyQuran: true,
    dailyDua: true,
    dailyHadith: false,
  },
  bookmarks: {
    verses: ['1:1', '2:255', '94:5'],
    hadiths: ['bukhari-1'],
    duas: ['morning-1', 'forgiveness-1'],
    readDuas: ['morning-1'],
    completedGuides: ['understanding-salah'],
  },
  lastRead: {
    surahNumber: 1,
    verseNumber: 1,
  },
  ramadan: {
    khatamDays: 30,
    completedJuz: [1, 2, 3, 4],
    checklist: {
      quran: true,
      salah: true,
      dhikr: true,
      dua: false,
      charity: false,
      reflection: false,
    },
    savedReflections: ['day-1'],
  },
  demoTooltipDismissed: false,
  hasSeenLoader: false,
};

const STORAGE_KEY = 'noor_islam4everyone_demo_v1';

interface AppContextValue {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
  setCity: (cityId: string) => void;
  toggleVerseBookmark: (key: string) => void;
  toggleHadithBookmark: (id: string) => void;
  toggleDuaBookmark: (id: string) => void;
  toggleDuaRead: (id: string) => void;
  toggleGuideComplete: (id: string) => void;
  resetDemo: () => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'info' | 'success') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_APP_STATE,
          ...parsed,
          profile: { ...DEFAULT_APP_STATE.profile, ...(parsed.profile || {}) },
          religious: { ...DEFAULT_APP_STATE.religious, ...(parsed.religious || {}) },
          appearance: { ...DEFAULT_APP_STATE.appearance, ...(parsed.appearance || {}) },
          notifications: {
            ...DEFAULT_APP_STATE.notifications,
            ...(parsed.notifications || {}),
            adhan: {
              ...DEFAULT_APP_STATE.notifications.adhan,
              ...(parsed.notifications?.adhan || {}),
            },
          },
          bookmarks: { ...DEFAULT_APP_STATE.bookmarks, ...(parsed.bookmarks || {}) },
          lastRead: { ...DEFAULT_APP_STATE.lastRead, ...(parsed.lastRead || {}) },
          ramadan: {
            ...DEFAULT_APP_STATE.ramadan,
            ...(parsed.ramadan || {}),
            checklist: {
              ...DEFAULT_APP_STATE.ramadan.checklist,
              ...(parsed.ramadan?.checklist || {}),
            },
          },
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_APP_STATE;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.appearance.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.appearance.theme]);

  const showToast = useCallback((message: string, type: 'info' | 'success' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => updater(prev));
  }, []);

  const setCity = useCallback(
    (cityId: string) => {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, cityId },
      }));
    },
    []
  );

  const toggleVerseBookmark = useCallback(
    (key: string) => {
      setState((prev) => {
        const exists = prev.bookmarks.verses.includes(key);
        const verses = exists
          ? prev.bookmarks.verses.filter((v) => v !== key)
          : [...prev.bookmarks.verses, key];
        showToast(exists ? 'Bookmark removed' : 'Verse bookmarked');
        return { ...prev, bookmarks: { ...prev.bookmarks, verses } };
      });
    },
    [showToast]
  );

  const toggleHadithBookmark = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.bookmarks.hadiths.includes(id);
        const hadiths = exists
          ? prev.bookmarks.hadiths.filter((v) => v !== id)
          : [...prev.bookmarks.hadiths, id];
        showToast(exists ? 'Removed from saved Hadith' : 'Hadith saved');
        return { ...prev, bookmarks: { ...prev.bookmarks, hadiths } };
      });
    },
    [showToast]
  );

  const toggleDuaBookmark = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.bookmarks.duas.includes(id);
        const duas = exists
          ? prev.bookmarks.duas.filter((v) => v !== id)
          : [...prev.bookmarks.duas, id];
        showToast(exists ? 'Removed from saved Duas' : 'Dua bookmarked');
        return { ...prev, bookmarks: { ...prev.bookmarks, duas } };
      });
    },
    [showToast]
  );

  const toggleDuaRead = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.readDuas.includes(id);
      const readDuas = exists
        ? prev.bookmarks.readDuas.filter((v) => v !== id)
        : [...prev.bookmarks.readDuas, id];
      return { ...prev, bookmarks: { ...prev.bookmarks, readDuas } };
    });
  }, []);

  const toggleGuideComplete = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.bookmarks.completedGuides.includes(id);
        const completedGuides = exists
          ? prev.bookmarks.completedGuides.filter((v) => v !== id)
          : [...prev.bookmarks.completedGuides, id];
        showToast(exists ? 'Marked as unread' : 'Guide marked as completed');
        return { ...prev, bookmarks: { ...prev.bookmarks, completedGuides } };
      });
    },
    [showToast]
  );

  const resetDemo = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...DEFAULT_APP_STATE, hasSeenLoader: true });
    showToast('Demo state restored to defaults', 'info');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        state,
        updateState,
        setCity,
        toggleVerseBookmark,
        toggleHadithBookmark,
        toggleDuaBookmark,
        toggleDuaRead,
        toggleGuideComplete,
        resetDemo,
        toasts,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
