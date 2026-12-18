import React, { useState } from 'react';
import { ArrowLeft, Clock, CheckCircle2 } from 'lucide-react';
import { GUIDES, GUIDE_CATEGORIES, GuideArticle } from '../../data/guidesData';
import { useApp } from '../../store/AppContext';

export const GuidesPage: React.FC = () => {
  const { state, toggleGuideComplete } = useApp();
  const [category, setCategory] = useState<string>('All');
  const [selected, setSelected] = useState<GuideArticle | null>(null);

  if (selected) {
    const completed = state.bookmarks.completedGuides.includes(selected.id);
    return (
      <article className="max-w-3xl mx-auto space-y-8">
        <button
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-2 text-sm text-[#85877F] hover:text-[#202E28]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Islamic Guides
        </button>

        <header className="space-y-3 pb-6 border-b border-[#E5E1D8] dark:border-[#2E3D36]">
          <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
            {selected.category} · {selected.readingTime}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-5xl leading-tight">
            {selected.title}
          </h1>
          <p className="text-base text-[#85877F] leading-relaxed">{selected.excerpt}</p>
        </header>

        <div className="space-y-8">
          {selected.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-serif-display text-2xl">{sec.heading}</h2>
              <p className="text-base leading-8 text-[#202E28]/85 dark:text-[#F2EFE9]/85">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="pt-6 border-t border-[#E5E1D8] dark:border-[#2E3D36] flex items-center justify-between">
          <button
            onClick={() => toggleGuideComplete(selected.id)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              completed
                ? 'bg-[#354438] text-[#F7F5EF]'
                : 'bg-[#EEEAE0] dark:bg-[#1E2924] text-[#202E28] dark:text-[#F2EFE9] hover:bg-[#354438] hover:text-[#F7F5EF]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {completed ? 'Completed' : 'Mark Guide as Completed'}
          </button>
        </div>
      </article>
    );
  }

  const filtered = GUIDES.filter((g) => category === 'All' || g.category === category);

  return (
    <div className="space-y-7">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">Knowledge Centre</span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Islamic Guides</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Calm, structured reading guides for everyday worship, reflection, and character.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {GUIDE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              category === cat
                ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                : 'bg-white dark:bg-[#1E2924] border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((guide) => {
          const done = state.bookmarks.completedGuides.includes(guide.id);
          return (
            <button
              key={guide.id}
              onClick={() => setSelected(guide)}
              className="text-left p-6 rounded-3xl bg-white dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] hover:border-[#354438] transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#A88B65]">
                  <span>{guide.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#85877F]">
                    <Clock className="w-3.5 h-3.5" /> {guide.readingTime}
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl">{guide.title}</h2>
                <p className="text-sm text-[#85877F] leading-relaxed">{guide.excerpt}</p>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs font-medium text-[#354438] dark:text-[#C8B99F]">
                <span>Read Guide →</span>
                {done && <CheckCircle2 className="w-4 h-4 text-[#354438] dark:text-[#9AA58F]" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
