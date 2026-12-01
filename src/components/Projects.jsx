import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Star, GitFork, ExternalLink, FileText, GraduationCap, Rocket, BookOpen } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import projectData from '../data/projects.json';
import { useLanguage } from '../i18n/LanguageContext';
import Pagination from './Pagination';

const GITHUB_USERNAME = 'qdanba';

function Sparkline({ values }) {
  const data = values.map((v, i) => ({ i, v }));
  return (
    <div className="h-12 w-full mb-4 -mt-1">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke="var(--accent)"
            strokeWidth={2}
            fill="url(#sparkFill)"
            isAnimationActive
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function Projects() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  const catLabel = (key) => t.projects.categories[key] || key;

  const handleCategoryChange = (key) => {
    setActiveCategory(key);
    setCurrentPage(1);
  };

  const categoryKeys = ['All', ...new Set(projectData.map((p) => p.categoryKey))];

  const filteredProjects = activeCategory === 'All'
    ? projectData
    : projectData.filter((p) => p.categoryKey === activeCategory);

  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="projects" className="py-24 bg-[var(--surface-low)]/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12">
          <h2 className="section-title text-primary mb-4">
            {t.projects.title}
          </h2>
          <div className="section-bar"></div>
        </div>

        {/* Category Slicers */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categoryKeys.map((key) => (
            <button
              key={key}
              onClick={() => handleCategoryChange(key)}
              className={`filter-pill ${activeCategory === key ? 'filter-pill-active' : ''}`}
            >
              <span>{key === 'All' ? t.projects.all : catLabel(key)}</span>
              <span className="filter-count">
                {key === 'All'
                  ? projectData.length
                  : projectData.filter((p) => p.categoryKey === key).length}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {paginatedProjects.map((project) => {
              const hasRepo = Boolean(project.githubUrl);
              const hasReport = Boolean(project.reportUrl);
              const hasDoc = Boolean(project.docUrl);
              const hasLive = Boolean(project.liveUrl);
              const hasYoutube = Boolean(project.youtubeEmbedUrl);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bento-card equal-panel group"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-accent">
                      <Database size={24} />
                    </div>
                    {hasRepo ? (
                      <div className="flex items-center gap-3 text-xs text-text-secondary font-mono">
                        <div className="flex items-center gap-1">
                          <Star size={14} /> {project.stars}
                        </div>
                        <div className="flex items-center gap-1">
                          <GitFork size={14} /> {project.forks}
                        </div>
                      </div>
                    ) : (
                      <span className="tag tag-muted">
                        <GraduationCap size={13} /> {t.projects.academicBadge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div className="mb-3">
                    {hasRepo ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl font-bold text-primary flex items-center gap-2 hover:text-accent transition-colors break-words"
                      >
                        {project.title}
                        <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </a>
                    ) : (
                      <span className="text-xl font-bold text-primary flex items-center gap-2 break-words">
                        {project.title}
                      </span>
                    )}
                  </div>

                  {/* Sparkline */}
                  {Array.isArray(project.chart) && <Sparkline values={project.chart} />}

                  {/* Description */}
                  <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                    {project.description[lang]}
                  </p>

                  {/* Embedded YouTube Video */}
                  {hasYoutube && (
                    <div className="relative w-full aspect-video mb-4 rounded-xl overflow-hidden border border-card-border shadow-sm bg-black/5">
                      <iframe
                        src={project.youtubeEmbedUrl}
                        title={project.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  )}

                  {/* Dashboard Image Link */}
                  {project.dashboardImage && project.dashboardUrl && (
                    <a
                      href={project.dashboardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/dash relative w-full aspect-[16/10] mb-4 rounded-lg overflow-hidden border border-card-border shadow-sm block"
                    >
                      <img
                        src={project.dashboardImage}
                        alt={`${project.title} Dashboard`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/dash:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/dash:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="flex items-center gap-2 bg-accent text-[var(--on-accent)] px-5 py-2.5 rounded-full font-bold text-sm shadow-xl transform translate-y-4 group-hover/dash:translate-y-0 transition-transform">
                          <ExternalLink size={16} /> {t.projects?.viewDashboard || "View Dashboard"}
                        </span>
                      </div>
                    </a>
                  )}

                  {/* Action Links (Figma / Report / Documentation) */}
                  {(hasLive || hasReport || hasDoc) && (
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      {hasLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-[var(--on-accent)] font-bold text-xs shadow-sm hover:bg-[var(--accent-hover)] hover:shadow-md hover:-translate-y-0.5 transition-all"
                        >
                          <Rocket size={14} /> {t.projects.liveDemo}
                          <ExternalLink size={13} className="opacity-70 group-hover/btn:translate-x-0.5 transition-transform" />
                        </a>
                      )}

                      {hasReport && (
                        <a
                          href={project.reportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-accent/40 text-xs font-bold text-accent hover:bg-accent/10 transition-colors"
                        >
                          <FileText size={14} /> {t.projects.viewReport}
                        </a>
                      )}

                      {hasDoc && (
                        <a
                          href={project.docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-card-border text-xs font-bold text-text-secondary hover:text-accent hover:border-accent transition-colors"
                        >
                          <BookOpen size={14} /> {lang === 'vi' ? 'Tài liệu chi tiết' : 'Full Documentation'}
                        </a>
                      )}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="mt-auto pt-2">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-text-secondary">
                        &lt;/&gt; {t.projects.techStackLabel}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border border-card-border ${tech.bg} ${tech.color}`}
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length > 0 && (
          <Pagination
            totalItems={filteredProjects.length}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            setItemsPerPage={setItemsPerPage}
            setCurrentPage={setCurrentPage}
          />
        )}

        {/* GitHub contribution heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bento-card mt-10"
        >
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 mb-1 text-primary hover:text-accent transition-colors w-fit"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            <span className="font-bold">{t.projects.githubTitle}</span>
          </a>
          <p className="text-xs text-text-secondary font-mono mb-4">@{GITHUB_USERNAME} — {t.projects.githubSub}</p>
          <div className="overflow-x-auto">
            <img
              src={`https://ghchart.rshah.org/AA7639/${GITHUB_USERNAME}`}
              alt={`${GITHUB_USERNAME} GitHub contribution graph`}
              className="min-w-[640px] w-full"
              loading="lazy"
              onError={(e) => { e.target.parentElement.parentElement.style.display = 'none'; }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
