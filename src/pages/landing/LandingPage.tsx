import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  Volume2,
  Square,
  Menu,
  X,
  ChevronDown,
  BookOpen,
  Compass,
  Sparkles,
  Moon,
  Library,
  Globe,
  Check,
} from 'lucide-react';
import { NoorLogo } from '../../components/islamic/NoorLogo';
import { InteractiveDevicePreview } from './InteractiveDevicePreview';
import { LocationModal } from '../../components/modals/LocationModal';
import { useApp } from '../../store/AppContext';
import { getCityById, getNextPrayerInfo, formatTimeDisplay } from '../../data/prayerData';
import { speakArabicDemo, stopAudioDemo } from '../../utils/audioPlayer';

const ECOSYSTEM_PREVIEW = [
  {
    id: 'library',
    name: 'Digital Islamic Library',
    desc: 'Curated classical texts, commentaries, and verified translations in a serene reading room.',
  },
  {
    id: 'arabic',
    name: 'Arabic Language Lab',
    desc: 'Root-word exploration, Quranic morphology, and guided Arabic comprehension.',
  },
  {
    id: 'research',
    name: 'Islamic Research',
    desc: 'Structured scholarly citations across tafsir, hadith chains, and comparative fiqh.',
  },
  {
    id: 'learning',
    name: 'Online Learning',
    desc: 'Self-paced courses with qualified teachers covering foundations, spirituality, and history.',
  },
  {
    id: 'travel',
    name: 'Islamic Travel',
    desc: 'Thoughtful Umrah & heritage travel planning with sacred site reflections.',
  },
  {
    id: 'charity',
    name: 'Charity & Giving',
    desc: 'Transparent Zakah & Sadaqah tracking connected to vetted humanitarian initiatives.',
  },
];

export const LandingPage: React.FC = () => {
  const { state, updateState, showToast } = useApp();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [playingVerse, setPlayingVerse] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [ecosystemModal, setEcosystemModal] = useState<(typeof ECOSYSTEM_PREVIEW)[0] | null>(null);

  const city = getCityById(state.profile.cityId);
  const prayerInfo = getNextPrayerInfo(city, now);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => () => stopAudioDemo(), []);

  // Configurable Ramadan 2027 demo countdown (approx Feb 8, 2027 — subject to moon sighting)
  const ramadanTarget = new Date('2027-02-08T00:00:00Z');
  const daysToRamadan = Math.max(
    0,
    Math.ceil((ramadanTarget.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );

  const handleToggleRecitation = () => {
    if (playingVerse) {
      stopAudioDemo();
      setPlayingVerse(false);
    } else {
      setPlayingVerse(true);
      const ok = speakArabicDemo('فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا', () =>
        setPlayingVerse(false)
      );
      if (!ok) {
        setPlayingVerse(false);
        showToast('Audio playback preview requires browser speech support', 'info');
      }
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setNewsletterDone(true);
    setNewsletterEmail('');
    showToast('Thank you for subscribing to NOOR updates');
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] dark:bg-[#17201C] text-[#202E28] dark:text-[#F2EFE9]">
      {/* 6.1 Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F5EF]/95 dark:bg-[#17201C]/95 backdrop-blur-md border-b border-[#E5E1D8] dark:border-[#2E3D36] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" aria-label="NOOR Home">
            <NoorLogo light={!scrolled} size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            {[
              ['Explore', '#explore'],
              ['Features', '#features'],
              ['Quran', '#quran-preview'],
              ['Ramadan', '#ramadan-preview'],
              ['About', '#ecosystem'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={`transition-colors ${
                  scrolled
                    ? 'text-[#202E28]/80 dark:text-[#F2EFE9]/80 hover:text-[#354438]'
                    : 'text-[#F7F5EF]/85 hover:text-white'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => {
                const next =
                  state.profile.language === 'English'
                    ? 'العربية'
                    : state.profile.language === 'العربية'
                    ? 'اردو'
                    : 'English';
                updateState((p) => ({ ...p, profile: { ...p.profile, language: next } }));
                showToast(`Language preference: ${next}`, 'info');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors ${
                scrolled
                  ? 'border-[#E5E1D8] dark:border-[#2E3D36] text-[#202E28] dark:text-[#F2EFE9] hover:bg-[#EEEAE0]'
                  : 'border-white/25 text-[#F7F5EF] hover:bg-white/10'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {state.profile.language}
            </button>
            <Link
              to="/app"
              className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                scrolled
                  ? 'text-[#202E28] dark:text-[#F2EFE9] hover:bg-[#EEEAE0]'
                  : 'text-[#F7F5EF] hover:bg-white/10'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/app"
              className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all ${
                scrolled
                  ? 'bg-[#354438] text-[#F7F5EF] hover:bg-[#202E28]'
                  : 'bg-[#F7F5EF] text-[#202E28] hover:bg-[#EEEAE0]'
              }`}
            >
              Explore App
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-[#202E28]' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F7F5EF] dark:bg-[#17201C] border-b border-[#E5E1D8] dark:border-[#2E3D36] px-6 py-5 space-y-4">
            <div className="flex flex-col gap-3 text-sm">
              {[
                ['Explore', '#explore'],
                ['Features', '#features'],
                ['Quran', '#quran-preview'],
                ['Ramadan', '#ramadan-preview'],
                ['About', '#ecosystem'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-[#202E28] dark:text-[#F2EFE9]"
                >
                  {label}
                </a>
              ))}
            </div>
            <Link
              to="/app"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-full bg-[#354438] text-[#F7F5EF] text-sm font-medium"
            >
              Explore NOOR App
            </Link>
          </div>
        )}
      </header>

      {/* 6.2 Cinematic Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#202E28]">
        <motion.img
          src="/images/hero-mosque.jpg"
          alt="Serene grand mosque courtyard at dawn"
          initial={{ scale: 1.06, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#202E28]/65 via-[#202E28]/45 to-[#202E28]/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-[#F7F5EF] pt-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#C8B99F] mb-5"
          >
            A more connected way to experience your faith
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif-display text-4xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight"
          >
            Your faith.
            <br />
            Your everyday companion.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg text-[#F7F5EF]/85 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Everything you need to read, learn, reflect and stay connected with your faith —
            thoughtfully brought together in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/app"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#F7F5EF] text-[#202E28] text-sm font-medium hover:bg-[#EEEAE0] transition-colors"
            >
              Explore NOOR <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-[#F7F5EF]/35 text-[#F7F5EF] text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Discover Features
            </a>
          </motion.div>
        </div>

        <a
          href="#prayer-strip"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#F7F5EF]/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.2em]"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* 6.3 Live Prayer Information Strip */}
      <section
        id="prayer-strip"
        className="bg-white dark:bg-[#1E2924] border-b border-[#E5E1D8] dark:border-[#2E3D36]"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setLocationModalOpen(true)}
            className="inline-flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] flex items-center justify-center text-[#354438] dark:text-[#C8B99F]">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-[#85877F]">Location (Demo)</p>
              <p className="text-sm font-medium group-hover:text-[#354438] transition-colors">
                {city.name}, {city.country}
              </p>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <div>
              <p className="text-xs text-[#85877F]">Local Time</p>
              <p className="text-sm font-medium tabular-nums">
                {formatTimeDisplay(prayerInfo.localTime24, state.profile.timeFormat)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#85877F]">Next Prayer</p>
              <p className="text-sm font-medium text-[#354438] dark:text-[#9AA58F]">
                {prayerInfo.nextPrayer.name} ·{' '}
                <span className="tabular-nums">
                  {formatTimeDisplay(prayerInfo.nextPrayer.time, state.profile.timeFormat)}
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#85877F]">Countdown</p>
              <p className="text-sm font-semibold tabular-nums text-[#A88B65]">
                {prayerInfo.countdown}
              </p>
            </div>
            <div className="hidden lg:block">
              <p className="text-xs text-[#85877F]">Hijri Date (Demo)</p>
              <p className="text-sm font-medium">9 Rajab 1448 AH</p>
            </div>
          </div>

          <Link
            to="/app/prayer"
            className="text-xs font-medium text-[#354438] dark:text-[#C8B99F] hover:underline inline-flex items-center gap-1"
          >
            Full Timetable <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 6.4 Introduction Section */}
      <section id="explore" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65] font-medium">
              Philosophy
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl leading-tight">
              Faith, thoughtfully brought together.
            </h2>
            <p className="text-[#85877F] text-base leading-relaxed">
              From your daily prayers to deeper learning, discover a calmer and more connected way
              to experience your faith. Designed with architectural restraint so nothing distracts
              from what matters.
            </p>
            <div className="pt-2">
              <Link
                to="/app"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#354438] text-[#F7F5EF] text-sm font-medium hover:bg-[#202E28] transition-colors"
              >
                Enter the Application <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-[#E5E1D8] dark:border-[#2E3D36] shadow-sm">
              <img
                src="/images/intro-architecture.jpg"
                alt="Sunlit limestone Islamic courtyard arches"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-cover hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 Feature Showcase (Alternating Editorial Layout) */}
      <section id="features" className="py-20 px-6 bg-white/60 dark:bg-[#1E2924]/30">
        <div className="max-w-6xl mx-auto space-y-20">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65] font-medium">
              Core Experience
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2">
              Every module crafted with quiet precision.
            </h2>
          </div>

          {[
            {
              tag: 'Holy Quran',
              title: 'The words you return to.',
              desc: 'Explore the Holy Quran with refined Uthmanic Arabic typography, verified translations, sourced Tafsir notes, and calm audio recitation.',
              cta: 'Explore Quran',
              to: '/app/quran',
              icon: <BookOpen className="w-5 h-5" />,
              visual: (
                <div className="bg-[#F7F5EF] dark:bg-[#222F29] rounded-3xl p-8 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
                  <p className="text-xs uppercase tracking-widest text-[#A88B65]">Surah Ash-Sharh · 94:5–6</p>
                  <p className="font-quran text-2xl sm:text-3xl text-right leading-[2.4]">
                    فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا
                  </p>
                  <p className="text-sm text-[#85877F]">
                    “For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.”
                  </p>
                </div>
              ),
            },
            {
              tag: 'Salah & Qibla',
              title: 'Stay connected to every prayer.',
              desc: 'Location-based prayer schedules, Adhan preferences, an interactive Qibla compass, and nearby mosque discovery — unified in one place.',
              cta: 'Explore Prayer',
              to: '/app/prayer',
              icon: <Compass className="w-5 h-5" />,
              visual: (
                <div className="bg-[#202E28] text-[#F7F5EF] rounded-3xl p-8 space-y-5">
                  <div className="flex items-center justify-between text-xs text-[#C8B99F]">
                    <span>{city.name}, {city.country}</span>
                    <span>Qibla {city.qiblaDegrees}°</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 text-center">
                    {(['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const).map((p) => (
                      <div
                        key={p}
                        className={`rounded-xl py-3 px-1 ${
                          prayerInfo.nextPrayer.name === p
                            ? 'bg-[#354438] border border-[#C8B99F]/50'
                            : 'bg-white/5'
                        }`}
                      >
                        <p className="text-[11px] text-[#C8B99F]">{p}</p>
                        <p className="text-xs font-medium tabular-nums mt-1">{city.times[p]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              tag: 'NOOR AI Assistant',
              title: 'Questions deserve thoughtful answers.',
              desc: 'An Islamic learning companion that distinguishes between Quran, Hadith, and scholarly Fiqh perspectives — tailored to your school of thought.',
              cta: 'Meet the Assistant',
              to: '/app/assistant',
              icon: <Sparkles className="w-5 h-5" />,
              visual: (
                <div className="bg-[#F7F5EF] dark:bg-[#222F29] rounded-3xl p-8 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs text-[#354438] dark:text-[#9AA58F] bg-[#EEEAE0] dark:bg-[#1E2924] px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" /> Fiqh-aware · Sourced References
                  </div>
                  <p className="text-sm font-medium">“What is Zakah and who must pay it?”</p>
                  <p className="text-sm text-[#85877F] leading-relaxed">
                    Zakah is the third pillar of Islam — an obligatory annual charity (2.5% of
                    eligible net wealth) paid when zakatable assets exceed the Nisab for one lunar
                    year (Quran 9:60).
                  </p>
                </div>
              ),
            },
            {
              tag: 'Ramadan Companion',
              title: 'Make room for what matters.',
              desc: 'A serene companion for your Ramadan routine — Suhoor and Iftar schedules, Quran Khatam planning, and daily reflection prompts.',
              cta: 'Explore Ramadan',
              to: '/app/ramadan',
              icon: <Moon className="w-5 h-5" />,
              visual: (
                <div className="rounded-3xl overflow-hidden border border-[#E5E1D8] dark:border-[#2E3D36] relative h-56">
                  <img
                    src="/images/ramadan-evening.jpg"
                    alt="Warm lantern-lit mosque courtyard during Ramadan"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#202E28]/45 flex items-end p-6 text-[#F7F5EF]">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#C8B99F]">Ramadan 2027 Preview</p>
                      <p className="font-serif-display text-2xl mt-1">Daily Planner &amp; Khatam Guide</p>
                    </div>
                  </div>
                </div>
              ),
            },
            {
              tag: 'Islamic Knowledge',
              title: 'Keep learning, one day at a time.',
              desc: 'Discover verified Hadith collections, authentic daily Duas, practical Zakah & Inheritance calculators, and editorial Islamic guides.',
              cta: 'Explore Library',
              to: '/app/hadith',
              icon: <Library className="w-5 h-5" />,
              visual: (
                <div className="bg-[#F7F5EF] dark:bg-[#222F29] rounded-3xl p-8 border border-[#E5E1D8] dark:border-[#2E3D36] grid grid-cols-2 gap-3">
                  {[
                    ['Hadith Library', '/app/hadith'],
                    ['Daily Duas', '/app/duas'],
                    ['Zakah Calculator', '/app/zakah'],
                    ['Islamic Guides', '/app/guides'],
                  ].map(([title, route]) => (
                    <Link
                      key={title}
                      to={route}
                      className="p-4 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438] transition-colors flex items-center justify-between text-sm font-medium"
                    >
                      <span>{title}</span>
                      <ArrowRight className="w-4 h-4 text-[#A88B65]" />
                    </Link>
                  ))}
                </div>
              ),
            },
          ].map((item, idx) => (
            <div
              key={item.tag}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A88B65]">
                  {item.icon}
                  <span>{item.tag}</span>
                </div>
                <h3 className="font-serif-display text-3xl leading-snug">{item.title}</h3>
                <p className="text-[#85877F] text-base leading-relaxed">{item.desc}</p>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#354438] dark:text-[#C8B99F] hover:gap-3 transition-all pt-1"
                >
                  {item.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                {item.visual}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6.6 Interactive Feature Preview */}
      <InteractiveDevicePreview />

      {/* 6.7 Quran Preview Section */}
      <section id="quran-preview" className="py-24 px-6 bg-arch-pattern">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65] font-medium">
            Verse for Reflection
          </span>
          <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-8 sm:p-12 border border-[#E5E1D8] dark:border-[#2E3D36] shadow-xs space-y-6">
            <p className="font-quran text-3xl sm:text-4xl leading-[2.4] text-[#202E28] dark:text-[#F2EFE9]">
              فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا
            </p>
            <p className="font-editorial text-xl sm:text-2xl italic text-[#354438] dark:text-[#C8B99F]">
              “For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.”
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#85877F]">
              Surah Ash-Sharh · Verses 5–6
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleToggleRecitation}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438] text-sm font-medium transition-colors"
              >
                {playingVerse ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                {playingVerse ? 'Stop Audio Preview' : 'Listen to Verse'}
              </button>
              <Link
                to="/app/quran/reading?surah=94"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#354438] text-[#F7F5EF] text-sm font-medium hover:bg-[#202E28] transition-colors"
              >
                Open Quran <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6.8 Ramadan Section */}
      <section id="ramadan-preview" className="relative py-28 px-6 overflow-hidden bg-[#202E28] text-[#F7F5EF]">
        <img
          src="/images/ramadan-evening.jpg"
          alt="Warm Ramadan twilight courtyard"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C8B99F]">
              Ramadan 2027 · Demo Target Date
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl">A month to reconnect.</h2>
            <p className="text-[#F7F5EF]/80 text-base leading-relaxed">
              Prepare for Ramadan with Suhoor and Iftar schedules, a peaceful Quran Khatam planner,
              and daily reflections. Actual start date is subject to moon sighting.
            </p>
            <Link
              to="/app/ramadan"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F7F5EF] text-[#202E28] text-sm font-medium hover:bg-[#EEEAE0] transition-colors"
            >
              Explore Ramadan Companion <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-[#C8B99F]">Demo Countdown</p>
              <p className="font-serif-display text-4xl mt-2 tabular-nums">{daysToRamadan}</p>
              <p className="text-xs text-[#F7F5EF]/75 mt-1">Days until target demo date</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-[#C8B99F]">Suhoor &amp; Iftar</p>
              <p className="text-sm mt-3 tabular-nums">Suhoor: 05:18 AM</p>
              <p className="text-sm mt-1 tabular-nums">Iftar: 06:01 PM</p>
              <p className="text-[11px] text-[#F7F5EF]/60 mt-2">Sample {city.name} timings</p>
            </div>
          </div>
        </div>
      </section>

      {/* 21. Future Ecosystem Preview */}
      <section id="ecosystem" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65] font-medium">
              Islam4Everyone Vision
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2">
              More ways to stay connected.
            </h2>
            <p className="text-[#85877F] mt-3">
              Designed from day one to grow into a complete digital Islamic ecosystem. Click any
              pillar to preview the roadmap direction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ECOSYSTEM_PREVIEW.map((item) => (
              <button
                key={item.id}
                onClick={() => setEcosystemModal(item)}
                className="text-left p-6 rounded-2xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438] hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EEEAE0] dark:bg-[#222F29] text-[#A88B65]">
                    Coming Soon
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#85877F] group-hover:text-[#354438] group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="font-serif-display text-xl">{item.name}</h3>
                <p className="text-sm text-[#85877F] mt-2 leading-relaxed">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6.9 Final CTA */}
      <section className="py-24 px-6 bg-[#202E28] text-[#F7F5EF] bg-arch-pattern">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-serif-display text-4xl sm:text-5xl">Make space for what matters.</h2>
          <p className="text-[#F7F5EF]/80 text-base sm:text-lg">
            Your daily companion for prayer, learning and reflection.
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigate('/app')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#F7F5EF] text-[#202E28] text-sm font-medium hover:bg-[#EEEAE0] transition-colors"
            >
              Explore NOOR <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6.10 Footer */}
      <footer className="bg-[#EEEAE0] dark:bg-[#17201C] border-t border-[#E5E1D8] dark:border-[#2E3D36] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <NoorLogo size="md" showSubtext />
            <p className="text-sm text-[#85877F] leading-relaxed max-w-xs">
              A little closer to faith, every day. Built with care for a more connected Muslim
              community.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <p className="font-medium text-xs uppercase tracking-widest text-[#A88B65]">Explore</p>
            <ul className="space-y-2 text-[#85877F]">
              <li><Link to="/app/quran" className="hover:text-[#202E28]">Quran</Link></li>
              <li><Link to="/app/prayer" className="hover:text-[#202E28]">Prayer</Link></li>
              <li><Link to="/app/ramadan" className="hover:text-[#202E28]">Ramadan</Link></li>
              <li><Link to="/app/hadith" className="hover:text-[#202E28]">Islamic Library</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <p className="font-medium text-xs uppercase tracking-widest text-[#A88B65]">Platform</p>
            <ul className="space-y-2 text-[#85877F]">
              <li><a href="#explore" className="hover:text-[#202E28]">About</a></li>
              <li><Link to="/app/settings" className="hover:text-[#202E28]">Personalisation</Link></li>
              <li><button onClick={() => showToast('Demo privacy notice: all data stays in your browser', 'info')} className="hover:text-[#202E28]">Privacy</button></li>
              <li><button onClick={() => showToast('Interactive client acquisition prototype', 'info')} className="hover:text-[#202E28]">Terms</button></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-medium text-xs uppercase tracking-widest text-[#A88B65]">
              Stay Informed
            </p>
            <p className="text-sm text-[#85877F]">
              Receive thoughtful updates as we prepare for Ramadan 2027.
            </p>
            {newsletterDone ? (
              <div className="flex items-center gap-2 text-sm text-[#354438] dark:text-[#9AA58F] py-2">
                <Check className="w-4 h-4" /> Subscribed for demo updates.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="flex-1 px-4 py-2.5 rounded-full bg-white dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm focus:outline-none focus:border-[#354438]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-[#354438] text-[#F7F5EF] text-sm font-medium hover:bg-[#202E28] transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-[#E5E1D8] dark:border-[#2E3D36] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#85877F]">
          <p>© {new Date().getFullYear()} NOOR — Islam4Everyone. Interactive Product Demonstration.</p>
          <p>Built with care for a more connected Muslim community.</p>
        </div>
      </footer>

      {/* Location Modal */}
      <LocationModal open={locationModalOpen} onClose={() => setLocationModalOpen(false)} />

      {/* Future Ecosystem Preview Modal */}
      {ecosystemModal && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#202E28]/55 backdrop-blur-xs p-4"
          onClick={() => setEcosystemModal(null)}
        >
          <div
            className="max-w-md w-full bg-[#F7F5EF] dark:bg-[#1E2924] rounded-2xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest text-[#A88B65]">
                Future Ecosystem Pillar
              </span>
              <button
                onClick={() => setEcosystemModal(null)}
                className="p-1.5 rounded-full hover:bg-[#EEEAE0]"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-serif-display text-2xl">{ecosystemModal.name}</h3>
            <p className="text-sm text-[#85877F] leading-relaxed">{ecosystemModal.desc}</p>
            <p className="text-xs text-[#85877F] bg-[#EEEAE0]/70 dark:bg-[#222F29] p-3 rounded-xl">
              Planned for Phase 2+ of the Islam4Everyone ecosystem roadmap following the Ramadan
              2027 core launch.
            </p>
            <button
              onClick={() => setEcosystemModal(null)}
              className="w-full py-2.5 rounded-full bg-[#354438] text-[#F7F5EF] text-sm font-medium"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
