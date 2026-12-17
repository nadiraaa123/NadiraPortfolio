import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { Language } from '../data/translations';

interface FeaturedMarqueeProps {
  lang: Language;
  onViewAll: () => void; // "View all" button jumps to the Projects section
}

// A strip of featured projects that slides right-to-left in a loop.
// Clicking a card opens that project's case study directly.
// The list is rendered twice so the animation (translateX 0 -> -50%) wraps seamlessly;
// each card uses a right margin (not flex gap) so both halves are exactly the same width.
export const FeaturedMarquee: React.FC<FeaturedMarqueeProps> = ({ lang, onViewAll }) => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const featured = PROJECTS_DATA.filter((p) => p.featured);
  if (featured.length === 0) return null;

  return (
    <section aria-label="Featured projects" className="py-8 overflow-hidden">
      <div className="marquee-track flex w-max">
        {[...featured, ...featured].map((project, idx) => (
          <button
            key={`${project.id}-${idx}`}
            type="button"
            onClick={(e) => {
              // Drop focus so the strip does not stay paused (it pauses on focus) after the modal closes.
              e.currentTarget.blur();
              setActiveProject(project);
            }}
            aria-hidden={idx >= featured.length}
            tabIndex={idx >= featured.length ? -1 : 0}
            className="w-64 mr-5 shrink-0 text-left rounded-2xl overflow-hidden bg-white dark:bg-[#20121e] border border-[#f4dced] dark:border-[#42263e] shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-36 object-cover object-top bg-[#fff7f9] dark:bg-[#281827]"
            />
            <div className="px-4 py-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#a73453] dark:text-[#ef6b8a]">
                {project.category}
              </span>
              <p className="text-sm font-semibold text-[#251723] dark:text-[#fce8f3] line-clamp-2">
                {project.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center mt-6 px-6">
        <button
          type="button"
          onClick={onViewAll}
          className="px-6 py-2.5 rounded-full border-2 border-[#ef6b8a]/40 text-[#a73453] dark:text-[#ef6b8a] text-sm font-bold flex items-center gap-1.5 hover:bg-[#a73453] hover:text-white hover:border-[#a73453] transition-colors cursor-pointer"
        >
          {lang === 'id' ? 'Lihat selengkapnya' : 'View all projects'}
          <span className="material-symbols-outlined text-base">arrow_downward</span>
        </button>
      </div>

      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
};
