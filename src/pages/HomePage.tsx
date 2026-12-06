import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  ListChecks,
  Play,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { STAGES } from '../data/stages';
import { CHAPTERS, CHAPTERS_BY_SLUG } from '../data/courseIndex';
import { CHECKLIST_TASKS } from '../data/checklist';
import { useLearningStore } from '../store/useLearningStore';

export const HomePage: React.FC = () => {
  const { completedChapters, lastRead, completedTasks } = useLearningStore();

  const totalChapters = CHAPTERS.length;
  const completedCount = completedChapters.length;
  const progressPct = Math.round((completedCount / totalChapters) * 100);

  const recentChapter =
    (lastRead?.chapterSlug && CHAPTERS_BY_SLUG[lastRead.chapterSlug]) || CHAPTERS[0];
  const hasStarted = Boolean(lastRead?.chapterSlug);

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Hero Workbench Card */}
        <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-5 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="ig-gradient inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              零基础实战工作台 · Vol. 05
            </span>
            <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300">
              4 大阶段 · {totalChapters} 大核心章节 · {CHECKLIST_TASKS.length} 项实操任务
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-tight">
            Instagram 海外社媒实战学习课程
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-3xl">
            面向零基础外贸与跨境供应链团队的系统实战教程。帮你彻底避开手机端 Boost Post 30% 苹果税与 Facebook 粗糙混投误区，从高审美九宫格门面、9:16 Reels 与 4:5 轮播制作，到纯 IG 版位 + ManyChat 自动筛客、收藏受众再营销及私信高转化成交全链路落地。
          </p>

          {/* Compact Real Progress Row */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121318] p-4">
            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">课程总章节 / 已完成</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                  {completedCount}
                </span>
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  / {totalChapters} 章
                </span>
              </div>
            </div>

            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">整体学习进度</div>
              <div className="mt-1 flex items-center gap-2.5">
                <span className="ig-gradient-text text-2xl font-extrabold">{progressPct}%</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className="ig-gradient h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">最近阅读章节</div>
              <div className="mt-1 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                第 {recentChapter.number} 章：{recentChapter.title}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                实战清单已完成 {completedTasks.length} / {CHECKLIST_TASKS.length}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={`/chapter/${recentChapter.slug}${
                lastRead?.sectionId ? `#${lastRead.sectionId}` : ''
              }`}
              className="ig-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>
                {hasStarted
                  ? `继续学习：第 ${recentChapter.number} 章`
                  : '开始学习：第 1 章'}
              </span>
            </Link>

            <Link
              to="/catalog"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1c1e26] px-5 py-2.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              <BookOpen className="h-4 w-4 text-pink-600 dark:text-pink-400" />
              <span>查看完整课程目录</span>
            </Link>

            <Link
              to="/checklist"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1c1e26] px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              <ListChecks className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span>实战清单</span>
            </Link>
          </div>
        </section>

        {/* Four-Stage Structured Roadmap */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-pink-600 dark:text-pink-400" />
              <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                四阶段实战学习路线图
              </h2>
            </div>
            <Link
              to="/catalog"
              className="text-xs font-semibold text-pink-600 dark:text-pink-400 hover:underline flex items-center gap-1"
            >
              全部章节 <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 sm:p-5 space-y-3"
              >
                <div>
                  <span className="inline-block rounded-full ig-gradient-soft px-2.5 py-0.5 text-xs font-semibold text-pink-700 dark:text-pink-300">
                    {stage.badge}
                  </span>
                  <h3 className="mt-1.5 text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {stage.goal}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {stage.chapterSlugs.map((slug) => {
                    const ch = CHAPTERS_BY_SLUG[slug];
                    if (!ch) return null;
                    const done = completedChapters.includes(slug);
                    const isRecent = recentChapter.slug === slug && hasStarted;
                    return (
                      <Link
                        key={slug}
                        to={`/chapter/${slug}`}
                        className={`group flex items-start justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                          isRecent
                            ? 'border-pink-300 dark:border-pink-500/50 ig-gradient-soft'
                            : 'border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#121318] hover:border-pink-300 dark:hover:border-pink-600/50'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-pink-600 dark:text-pink-400">
                              第 {ch.number} 章
                            </span>
                            <span className="inline-flex items-center gap-1 text-zinc-400">
                              <Clock className="h-3 w-3" /> {ch.readTimeMinutes} 分钟
                            </span>
                            {isRecent && (
                              <span className="rounded bg-pink-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                最近阅读
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                            {ch.title}
                          </div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                            {ch.subtitle}
                          </p>
                        </div>

                        <div className="shrink-0 mt-1">
                          {done ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors" />
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
};
