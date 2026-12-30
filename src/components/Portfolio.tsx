'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useCms } from './CmsProvider';
import Pagination from './Pagination';

const ITEMS_PER_PAGE = 6;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#38F2FF',
  JavaScript: '#D4FF00',
  Python: '#60A5FA',
  HTML: '#FB7185',
  CSS: '#A78BFA',
  Java: '#FBBF24',
  'C#': '#34D399',
  Go: '#22D3EE',
  Rust: '#FDBA74',
  PHP: '#818CF8',
  Ruby: '#F43F5E',
  Swift: '#FB923C',
  Kotlin: '#C084FC',
  Dart: '#2DD4BF',
  Vue: '#4ADE80',
  Shell: '#A3E635',
};

function LanguageDot({ language }: { language: string | null }) {
  return (
    <span
      className="w-2 h-2 rounded-full inline-block flex-shrink-0"
      style={{
        backgroundColor: (language && LANGUAGE_COLORS[language]) || '#8D96A8',
      }}
    />
  );
}

function StarIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
      <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

interface GitHubRepo {
  id: number;
  name: string;
  originalName?: string;
  fullName: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  homepage: string | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  size: number;
  customCategory?: string;
  featured?: boolean;
}

function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 1) return 'Today';
  if (diffDays === 1) return '1d ago';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

function formatSize(sizeKB: number): string {
  if (sizeKB < 1024) return `${sizeKB} KB`;
  return `${(sizeKB / 1024).toFixed(1)} MB`;
}

function stripLeadingEmoji(text?: string): string {
  if (!text) return '';
  return text.replace(/^[\p{Emoji}\p{Extended_Pictographic}\uFE0F\u200D\s]+/gu, '').trim() || text;
}

export default function Portfolio() {
  const { content } = useCms();
  const { githubConfig, repoOverrides } = content;

  const [rawRepos, setRawRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const fetchRepos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const query = githubConfig.username
        ? `?username=${encodeURIComponent(githubConfig.username)}`
        : '';
      const res = await fetch(`/api/github${query}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data: GitHubRepo[] = await res.json();
      setRawRepos(data);
    } catch {
      setError('Unable to load repositories. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [githubConfig.username]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  const repos = useMemo(() => {
    const overrideMap = new Map(repoOverrides.map((o) => [o.repo_name, o]));

    const enriched = rawRepos
      .filter((repo) => {
        const override = overrideMap.get(repo.name);
        return !override?.excluded;
      })
      .map((repo) => {
        const override = overrideMap.get(repo.name);
        if (override) {
          return {
            ...repo,
            originalName: repo.name,
            name: override.title_override || repo.name,
            description: override.description_override || repo.description,
            topics:
              override.topics_override && override.topics_override.length > 0
                ? override.topics_override
                : repo.topics,
            customCategory: override.custom_category || undefined,
            featured: Boolean(override.featured),
          };
        }
        return {
          ...repo,
          originalName: repo.name,
          featured: false,
        };
      });

    return enriched.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
    });
  }, [rawRepos, repoOverrides]);

  const languages = useMemo(
    () => [
      'All',
      ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean) as string[])),
    ],
    [repos]
  );

  const filteredRepos = useMemo(
    () =>
      selectedFilter === 'All'
        ? repos
        : repos.filter((r) => r.language === selectedFilter),
    [repos, selectedFilter]
  );

  const handleFilterChange = (lang: string) => {
    setSelectedFilter(lang);
    setCurrentPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(filteredRepos.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedRepos = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredRepos.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredRepos, safePage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRepo(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="py-24 md:py-32 px-6 lg:px-8 bg-[#080A11] relative border-b border-[#D8E1EE]/[0.08] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 mb-12"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38F2FF] flex items-center gap-2">
                <span>✦</span>
                <span>02 // Code &amp; Systems</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0B0D14] border border-[#D8E1EE]/[0.14] font-mono text-[10px] uppercase tracking-[0.12em] text-[#D8E1EE]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF00]" />
                {githubConfig.badgeText}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-chrome">
              {githubConfig.heading}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
            <p className="text-sm md:text-base text-[#8D96A8] leading-relaxed lg:text-right">
              {githubConfig.subtitle}
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#38F2FF]/40 via-[#D8E1EE]/15 to-transparent origin-left"
          />
        </motion.div>

        {/* Filter Bar */}
        {!loading && !error && (
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {languages.map((lang) => {
              const isActive = selectedFilter === lang;
              const count =
                lang === 'All'
                  ? repos.length
                  : repos.filter((r) => r.language === lang).length;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleFilterChange(lang)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#D4FF00] text-[#05060A] border-[#D4FF00] font-semibold shadow-[0_0_16px_rgba(212,255,0,0.28)]'
                      : 'bg-[#0B0D14] text-[#8D96A8] border-[#D8E1EE]/[0.12] hover:text-[#F4F6FA] hover:border-[#38F2FF]/50'
                  }`}
                >
                  {lang !== 'All' && <LanguageDot language={lang} />}
                  <span>{lang}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-[#05060A]/65' : 'text-[#8D96A8]/65'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
              <div key={i} className="rounded-2xl chrome-card p-6 animate-pulse">
                <div className="h-3 w-24 bg-[#D8E1EE]/[0.08] rounded mb-4" />
                <div className="h-5 w-40 bg-[#D8E1EE]/[0.1] rounded mb-2" />
                <div className="h-3 w-full bg-[#D8E1EE]/[0.06] rounded mb-2" />
                <div className="h-3 w-2/3 bg-[#D8E1EE]/[0.06] rounded mb-6" />
                <div className="flex gap-2 pt-4 border-t border-[#D8E1EE]/[0.08]">
                  <div className="h-4 w-16 bg-[#D8E1EE]/[0.08] rounded" />
                  <div className="h-4 w-12 bg-[#D8E1EE]/[0.08] rounded ml-auto" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-2xl chrome-card p-12 text-center">
            <p className="text-[#8D96A8] text-sm mb-5">{error}</p>
            <button
              type="button"
              onClick={fetchRepos}
              className="neon-volt-btn px-5 py-2.5 rounded-full text-xs font-semibold transition-all"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Repository Grid */}
        {!loading && !error && (
          <>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" layout>
              <AnimatePresence mode="popLayout">
                {paginatedRepos.map((repo, index) => (
                  <motion.article
                    key={repo.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    onClick={() => setSelectedRepo(repo)}
                    className={`group cursor-pointer rounded-2xl chrome-card chrome-card-hover p-6 flex flex-col justify-between ${
                      repo.featured ? 'border-[#D4FF00]/25' : ''
                    }`}
                  >
                    <div>
                      {/* Top Meta Row */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2 min-w-0">
                          {repo.customCategory ? (
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4FF00] truncate">
                              {stripLeadingEmoji(repo.customCategory)}
                            </span>
                          ) : (
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D96A8]">
                              Repository
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="w-7 h-7 rounded-full bg-[#D8E1EE]/[0.06] hover:bg-[#38F2FF] text-[#8D96A8] hover:text-[#05060A] flex items-center justify-center transition-colors"
                              title="Live Demo"
                            >
                              <ExternalLinkIcon />
                            </a>
                          )}
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-7 h-7 rounded-full bg-[#D8E1EE]/[0.06] hover:bg-[#D4FF00] text-[#8D96A8] hover:text-[#05060A] flex items-center justify-center transition-colors"
                            title="View on GitHub"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Title & Path */}
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#F4F6FA] group-hover:text-[#38F2FF] transition-colors leading-snug mb-1">
                        {repo.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[#8D96A8]/70 truncate mb-3">
                        {repo.fullName}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-[#8D96A8] leading-relaxed line-clamp-2 min-h-[2.75rem] mb-5">
                        {repo.description || 'No description provided.'}
                      </p>

                      {/* Topics */}
                      {repo.topics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {repo.topics.slice(0, 3).map((topic) => (
                            <span
                              key={topic}
                              className="px-2 py-0.5 font-mono text-[10px] text-[#D8E1EE]/85 bg-[#D8E1EE]/[0.04] border border-[#D8E1EE]/[0.1] rounded"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#D8E1EE]/[0.08] text-xs text-[#8D96A8]">
                      <div className="flex items-center gap-2">
                        {repo.language && (
                          <>
                            <LanguageDot language={repo.language} />
                            <span className="font-medium text-[#D8E1EE]">{repo.language}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-3 font-mono text-[11px]">
                        {repo.stars > 0 && (
                          <span className="flex items-center gap-1">
                            <StarIcon />
                            {repo.stars}
                          </span>
                        )}
                        {repo.forks > 0 && (
                          <span className="flex items-center gap-1">
                            <ForkIcon />
                            {repo.forks}
                          </span>
                        )}
                        <span className="text-[#8D96A8]/65">{timeAgo(repo.pushedAt)}</span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            <Pagination
              currentPage={safePage}
              totalItems={filteredRepos.length}
              itemsPerPage={ITEMS_PER_PAGE}
              onPageChange={handlePageChange}
              itemLabel="repositories"
            />
          </>
        )}

        {/* GitHub Archive Link */}
        {!loading && !error && (
          <div className="mt-10 flex justify-center">
            <a
              href={`https://github.com/${githubConfig.username || 'diyoadisuta'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0B0D14] border border-[#D8E1EE]/[0.16] hover:border-[#38F2FF] hover:text-[#38F2FF] text-[#F4F6FA] text-xs font-mono uppercase tracking-[0.14em] transition-all"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>View All on GitHub</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </div>
        )}
      </div>

      {/* Repository Detail Modal */}
      <AnimatePresence>
        {selectedRepo && (
          <motion.div
            className="fixed inset-0 bg-[#040508]/88 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRepo(null)}
          >
            <motion.div
              className="chrome-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-7 border-b border-[#D8E1EE]/[0.1] flex items-start justify-between gap-4">
                <div>
                  {selectedRepo.customCategory && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4FF00] block mb-2">
                      {stripLeadingEmoji(selectedRepo.customCategory)}
                    </span>
                  )}
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-chrome">
                    {selectedRepo.name}
                  </h3>
                  <p className="font-mono text-xs text-[#8D96A8] mt-1">
                    {selectedRepo.fullName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRepo(null)}
                  className="w-8 h-8 rounded-full bg-[#D8E1EE]/[0.08] hover:bg-[#D4FF00] hover:text-[#05060A] text-[#D8E1EE] flex items-center justify-center transition-colors"
                  aria-label="Close Modal"
                >
                  &times;
                </button>
              </div>

              <div className="p-7 space-y-6">
                <p className="text-sm text-[#D8E1EE] leading-relaxed">
                  {selectedRepo.description || 'This repository does not have a description yet.'}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#D8E1EE]/[0.1] border border-[#D8E1EE]/[0.1] rounded-xl overflow-hidden">
                  {[
                    { label: 'Language', value: selectedRepo.language || 'N/A' },
                    { label: 'Stars', value: selectedRepo.stars.toString() },
                    { label: 'Forks', value: selectedRepo.forks.toString() },
                    { label: 'Size', value: formatSize(selectedRepo.size) },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-[#080A11] p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D96A8] block mb-1">
                        {stat.label}
                      </span>
                      <span className="text-sm font-semibold text-[#F4F6FA]">{stat.value}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {[
                    {
                      label: 'Created',
                      value: new Date(selectedRepo.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      }),
                    },
                    { label: 'Updated', value: timeAgo(selectedRepo.updatedAt) },
                    { label: 'Last Push', value: timeAgo(selectedRepo.pushedAt) },
                  ].map((item) => (
                    <div key={item.label}>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D96A8]">
                        {item.label}
                      </span>
                      <p className="text-sm text-[#D8E1EE] mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>

                {selectedRepo.topics.length > 0 && (
                  <div className="pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D96A8] block mb-2.5">
                      Topics
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedRepo.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-1 font-mono text-[11px] bg-[#D8E1EE]/[0.05] border border-[#D8E1EE]/[0.12] text-[#D8E1EE] rounded-md"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#D8E1EE]/[0.1]">
                  <a
                    href={selectedRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-volt-btn flex-1 min-w-[140px] flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold transition-all"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>View Source Code</span>
                  </a>
                  {selectedRepo.homepage && (
                    <a
                      href={selectedRepo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-transparent border border-[#D8E1EE]/[0.18] hover:border-[#38F2FF] hover:text-[#38F2FF] text-[#F4F6FA] text-xs font-semibold transition-colors"
                    >
                      <ExternalLinkIcon />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
