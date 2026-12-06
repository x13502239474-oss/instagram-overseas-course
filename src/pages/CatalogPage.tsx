import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { STAGES } from '../data/stages';
import { CHAPTERS, CHAPTERS_BY_SLUG } from '../data/courseIndex';
import { useLearningStore } from '../store/useLearningStore';

export const CatalogPage: React.FC = () => {
  const { completedChapters, lastRead, toggleChapterComplete } = useLearningStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(STAGES.map((s) => [s.id, true]))
  );

  const toggleStage = (id: string) =>
    setExpandedStages((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleChapterPreview = (slug: string) =>
    setExpandedChapters((prev) => ({ ...prev, [slug]: !prev[slug] }));

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-5">
        {/* Top Return & Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <Link
              to="/"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回首页工作台
            </Link>
            <h1 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
              完整多级课程目录
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              共 4 个阶段 · {CHAPTERS.length} 章 · 已完成 {completedChapters.length} 章，点击章节标题直接进入阅读
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#17181e] p-1">
            {(
              [
                { key: 'all', label: '全部' },
                { key: 'pending', label: '未完成' },
                { key: 'done', label: '已完成' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === tab.key
                    ? 'ig-gradient text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Multi-level Stages & Chapters */}
        <div className="space-y-4">
          {STAGES.map((stage) => {
            const stageOpen = expandedStages[stage.id] ?? true;
            const visibleChapters = stage.chapterSlugs
              .map((s) => CHAPTERS_BY_SLUG[s])
              .filter(Boolean)
              .filter((ch) => {
                const done = completedChapters.includes(ch.slug);
                if (filter === 'done') return done;
                if (filter === 'pending') return !done;
                return true;
              });

            if (visibleChapters.length === 0) return null;

            return (
              <section
                key={stage.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleStage(stage.id)}
                  className="flex w-full items-center justify-between gap-3 bg-zinc-50/80 dark:bg-[#1c1e26] px-4 py-3.5 text-left hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-bold text-pink-600 dark:text-pink-400">
                      {stage.badge}
                    </div>
                    <div className="mt-0.5 text-base font-bold text-zinc-950 dark:text-white">
                      {stage.title}
                    </div>
                  </div>
                  {stageOpen ? (
                    <ChevronDown className="h-5 w-5 shrink-0 text-zinc-400" />
                  ) : (
                    <ChevronRight className="h-5 w-5 shrink-0 text-zinc-400" />
                  )}
                </button>

                {stageOpen && (
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {visibleChapters.map((ch) => {
                      const isDone = completedChapters.includes(ch.slug);
                      const isCurrent = lastRead?.chapterSlug === ch.slug;
                      const previewOpen = expandedChapters[ch.slug] ?? true;

                      return (
                        <div
                          key={ch.slug}
                          className={`p-4 sm:p-5 ${
                            isCurrent ? 'ig-gradient-soft' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-bold text-pink-600 dark:text-pink-400">
                                  第 {ch.number} 章
                                </span>
                                <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                                  <Clock className="h-3.5 w-3.5" />
                                  约 {ch.readTimeMinutes} 分钟
                                </span>
                                {isCurrent && (
                                  <span className="ig-gradient rounded-full px-2 py-0.5 text-[10px] font-semibold text-white">
                                    当前章节
                                  </span>
                                )}
                                {isDone && (
                                  <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                    已完成
                                  </span>
                                )}
                              </div>

                              <Link
                                to={`/chapter/${ch.slug}`}
                                className="block text-base sm:text-lg font-bold text-zinc-950 dark:text-white hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                              >
                                {ch.title}
                              </Link>
                              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                                {ch.subtitle}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => toggleChapterComplete(ch.slug)}
                                aria-label={isDone ? '取消完成标记' : '标记已完成'}
                                className="touch-target flex items-center justify-center rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                              >
                                {isDone ? (
                                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <Circle className="h-5 w-5" />
                                )}
                              </button>

                              <Link
                                to={`/chapter/${ch.slug}`}
                                className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1c1e26] px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-pink-400 transition-colors"
                              >
                                <span>阅读</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </div>

                          {/* Expandable Multi-level Subsection Links */}
                          <div className="mt-3">
                            <button
                              type="button"
                              onClick={() => toggleChapterPreview(ch.slug)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                            >
                              {previewOpen ? (
                                <ChevronDown className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5" />
                              )}
                              <span>查看本章小节（{ch.deepDive.length + ch.practicalSteps.length} 节）</span>
                            </button>

                            {previewOpen && (
                              <div className="mt-2 flex flex-wrap gap-2">
                                {ch.deepDive.map((sec) => (
                                  <Link
                                    key={sec.id}
                                    to={`/chapter/${ch.slug}#${sec.id}`}
                                    className="rounded-lg border border-zinc-200/80 dark:border-zinc-700/80 bg-zinc-50 dark:bg-[#121318] px-2.5 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:border-pink-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                                  >
                                    {sec.title}
                                  </Link>
                                ))}
                                {ch.practicalSteps.map((ps) => (
                                  <Link
                                    key={ps.id}
                                    to={`/chapter/${ch.slug}#${ps.id}`}
                                    className="rounded-lg border border-purple-200/80 dark:border-purple-800/50 bg-purple-50/50 dark:bg-purple-950/25 px-2.5 py-1.5 text-xs font-medium text-purple-800 dark:text-purple-300 hover:border-purple-400 transition-colors"
                                  >
                                    实操：{ps.title}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
};
