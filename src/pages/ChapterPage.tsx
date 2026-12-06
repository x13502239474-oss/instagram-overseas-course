import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Compass,
  FileCheck2,
  HelpCircle,
  Layers,
  ListTree,
  Target,
  Wrench,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CHAPTERS_BY_SLUG, getChapterAdjacent } from '../data/courseIndex';
import { STAGES } from '../data/stages';
import { useLearningStore } from '../store/useLearningStore';
import { CalloutBox } from '../components/reader/CalloutBox';
import { ResponsiveTable } from '../components/reader/ResponsiveTable';
import { CopyTemplateCard } from '../components/reader/CopyTemplateCard';
import { PracticalStepCard } from '../components/reader/PracticalStepCard';
import { FaqAccordion } from '../components/reader/FaqAccordion';
import { ChapterNotesPanel } from '../components/reader/ChapterNotesPanel';
import { IgMetricsDiagnoser } from '../components/reader/IgMetricsDiagnoser';
import { CourseDiagram } from '../components/diagrams/CourseDiagram';

export const ChapterPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const chapter = slug ? CHAPTERS_BY_SLUG[slug] : undefined;

  const {
    completedChapters,
    chapterScrolls,
    toggleChapterComplete,
    recordVisit,
    saveChapterScroll,
    toggleBookmark,
    isBookmarked,
  } = useLearningStore();

  const [readProgress, setReadProgress] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const tocItems = useMemo(() => {
    if (!chapter) return [];
    return [
      { id: 'sec-objectives', label: '1. 本章学习目标' },
      { id: 'sec-foundations', label: '2. 基础概念' },
      ...chapter.deepDive.map((d) => ({ id: d.id, label: d.title })),
      ...chapter.practicalSteps.map((p) => ({ id: p.id, label: `4. ${p.title}` })),
      { id: 'sec-application', label: '5. 实际应用场景' },
      { id: 'sec-faq', label: '6. 常见问题' },
      { id: 'sec-summary', label: '7. 本章总结与笔记' },
    ];
  }, [chapter]);

  // Record visit & restore saved scroll position if no anchor hash
  useEffect(() => {
    if (!chapter) return;
    const hashId = location.hash ? location.hash.replace(/^#/, '') : undefined;
    recordVisit(chapter.slug, hashId);

    if (hashId) {
      const targetEl = document.getElementById(hashId);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    } else {
      const savedY = chapterScrolls[chapter.slug] ?? 0;
      window.scrollTo({ top: savedY, behavior: 'auto' });
    }
    // Only trigger when slug or hash changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter?.slug, location.hash]);

  // Track reading progress + throttled scroll saving
  useEffect(() => {
    if (!chapter) return;
    let timer: number | undefined;
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setReadProgress(pct);

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        saveChapterScroll(chapter.slug, window.scrollY);
      }, 280);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [chapter, saveChapterScroll]);

  if (!chapter) {
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-8 text-center space-y-4">
          <h1 className="text-xl font-bold">未找到对应课程章节</h1>
          <Link
            to="/catalog"
            className="ig-gradient inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold text-white"
          >
            返回课程目录
          </Link>
        </div>
      </AppShell>
    );
  }

  const stage = STAGES.find((s) => s.id === chapter.stageId);
  const { prev, next } = getChapterAdjacent(chapter.slug);
  const isCompleted = completedChapters.includes(chapter.slug);

  const jumpToSection = (id: string) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AppShell activeChapterSlug={chapter.slug}>
      {/* Fixed thin top reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent pointer-events-none">
        <div
          className="ig-gradient h-full transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl gap-8">
        {/* Main Long-Form Reading Article */}
        <article className="min-w-0 flex-1 max-w-3xl space-y-8">
          {/* Top Breadcrumb + Mobile TOC toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              to="/catalog"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#17181e] px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-pink-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回课程目录
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="xl:hidden inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
              >
                <ListTree className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
                <span>本章导航</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    mobileTocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => toggleChapterComplete(chapter.slug)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#17181e] text-zinc-800 dark:text-zinc-200 hover:border-emerald-500'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>已完成本章</span>
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4" />
                    <span>标记已完成</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {mobileTocOpen && (
            <div className="xl:hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#17181e] p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-zinc-500 dark:text-zinc-400 px-2 pb-1">
                本章快速跳转（阅读进度 {readProgress}%）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSection(item.id)}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1c1e26] px-2.5 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chapter Hero Header */}
          <header className="space-y-3 border-b border-zinc-200 dark:border-zinc-800 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {stage && (
                <span className="ig-gradient-soft rounded-full px-2.5 py-0.5 font-semibold text-pink-700 dark:text-pink-300">
                  {stage.badge}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                预计阅读 {chapter.readTimeMinutes} 分钟
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-snug">
              第 {chapter.number} 章：{chapter.title}
            </h1>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {chapter.subtitle}
            </p>
            <div className="rounded-xl bg-zinc-50 dark:bg-[#17181e] border border-zinc-200/80 dark:border-zinc-800 px-4 py-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <strong className="text-zinc-950 dark:text-white">本章实操交付成果：</strong>
              {chapter.deliverable}
            </div>
          </header>

          {/* 1. Learning Objectives */}
          <section id="sec-objectives" className="section-anchor space-y-3">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-pink-600 dark:text-pink-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                1. 本章学习目标
              </h2>
            </div>
            <ul className="space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17181e] p-4 sm:p-5">
              {chapter.learningObjectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-zinc-800 dark:text-zinc-200"
                >
                  <span className="ig-gradient mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Foundations & Plain-Language Concepts */}
          <section id="sec-foundations" className="section-anchor space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                2. 基础概念（零基础通俗拆解）
              </h2>
            </div>

            <div className="space-y-3 text-base leading-[1.8] text-zinc-700 dark:text-zinc-300">
              {chapter.foundations.intro.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {chapter.foundations.concepts.map((c) => (
                <div
                  key={c.term}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 space-y-2"
                >
                  <div>
                    <div className="text-sm font-bold text-zinc-950 dark:text-white">
                      {c.term}
                    </div>
                    {c.enTerm && (
                      <div className="text-[11px] font-mono text-pink-600 dark:text-pink-400">
                        {c.enTerm}
                      </div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {c.plainExplain}
                  </p>
                  <div className="rounded-lg bg-zinc-50 dark:bg-[#121318] px-3 py-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <strong className="text-zinc-800 dark:text-zinc-200">为什么重要：</strong>
                    {c.whyItMatters}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Detailed Knowledge Deep Dive */}
          <section className="space-y-8">
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
              <Layers className="h-5 w-5 text-pink-600 dark:text-pink-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                3. 详细知识讲解
              </h2>
            </div>

            {chapter.deepDive.map((sec) => {
              const bookmarked = isBookmarked(chapter.slug, sec.id);
              return (
                <div key={sec.id} id={sec.id} className="section-anchor space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white leading-snug">
                      {sec.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          chapterSlug: chapter.slug,
                          chapterNumber: chapter.number,
                          chapterTitle: chapter.title,
                          sectionId: sec.id,
                          sectionTitle: sec.title,
                          excerpt: sec.paragraphs[0] ?? sec.title,
                        })
                      }
                      aria-label={bookmarked ? '取消收藏该小节' : '收藏该小节'}
                      className={`shrink-0 inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        bookmarked
                          ? 'border-pink-400 bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300'
                          : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:border-pink-400'
                      }`}
                    >
                      {bookmarked ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5" />
                          <span>已收藏</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          <span>收藏</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-3 text-base leading-[1.8] text-zinc-700 dark:text-zinc-300">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#17181e] p-4 sm:p-5">
                      {sec.bullets.map((b, idx) => (
                        <li
                          key={idx}
                          className="text-sm sm:text-base leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-line"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.comparisons &&
                    sec.comparisons.map((cmp, idx) => (
                      <div
                        key={idx}
                        className="my-4 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden"
                      >
                        <div className="bg-zinc-100/80 dark:bg-[#1c1e26] px-4 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                          {cmp.label}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
                          <div className="p-4 bg-rose-50/40 dark:bg-rose-950/15">
                            <div className="text-xs font-bold text-rose-700 dark:text-rose-400 mb-1">
                              {cmp.leftTitle}
                            </div>
                            <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                              {cmp.leftText}
                            </p>
                          </div>
                          <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/15">
                            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                              {cmp.rightTitle}
                            </div>
                            <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                              {cmp.rightText}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}

                  {sec.table && <ResponsiveTable table={sec.table} />}

                  {sec.diagramId && <CourseDiagram id={sec.diagramId} />}

                  {sec.interactiveWidgetId === 'metrics-diagnoser' && <IgMetricsDiagnoser />}

                  {sec.copyTemplates &&
                    sec.copyTemplates.map((tpl) => (
                      <CopyTemplateCard key={tpl.id} template={tpl} />
                    ))}

                  {sec.callouts &&
                    sec.callouts.map((c, idx) => <CalloutBox key={idx} callout={c} />)}
                </div>
              );
            })}
          </section>

          {/* 4. Step-by-Step Practical Tutorials */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
              <Wrench className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                4. 实际操作教程（完整手把手步骤）
              </h2>
            </div>

            {chapter.practicalSteps.map((block) => (
              <div key={block.id} id={block.id} className="section-anchor space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                    {block.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {block.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  {block.steps.map((step) => (
                    <PracticalStepCard key={step.stepNumber} step={step} />
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* 5. Real-World Application */}
          <section id="sec-application" className="section-anchor space-y-3">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                5. 实际应用场景
              </h2>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-5 space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
                {chapter.realWorldApplication.scenarioTitle}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {chapter.realWorldApplication.context}
              </p>
              <ol className="space-y-2 border-l-2 border-pink-400/80 pl-4">
                {chapter.realWorldApplication.walkthrough.map((w, idx) => (
                  <li
                    key={idx}
                    className="text-sm sm:text-base leading-relaxed text-zinc-800 dark:text-zinc-200"
                  >
                    {w}
                  </li>
                ))}
              </ol>
              <div className="rounded-xl ig-gradient-soft px-4 py-3 text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                <strong>底层逻辑复盘：</strong>
                {chapter.realWorldApplication.whyItWorks}
              </div>
            </div>
          </section>

          {/* 6. FAQ */}
          <section id="sec-faq" className="section-anchor space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-pink-600 dark:text-pink-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                6. 常见问题与排障
              </h2>
            </div>
            <FaqAccordion items={chapter.faq} />
          </section>

          {/* 7. Chapter Summary + Complete Toggle + Notes */}
          <section id="sec-summary" className="section-anchor space-y-6">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                7. 本章总结
              </h2>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-5 space-y-4">
              <ul className="space-y-2.5">
                {chapter.summary.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-zinc-800 dark:text-zinc-200"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl bg-zinc-50 dark:bg-[#121318] px-4 py-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                👉 {chapter.summary.nextStepHint}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => toggleChapterComplete(chapter.slug)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'ig-gradient text-white shadow-sm'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isCompleted ? '已学完本章（点击可取消）' : '标记本章已完成'}</span>
                </button>

                <Link
                  to="/checklist"
                  className="text-xs font-semibold text-pink-600 dark:text-pink-400 hover:underline"
                >
                  前往实战清单勾选实操任务 →
                </Link>
              </div>
            </div>

            <ChapterNotesPanel chapterSlug={chapter.slug} chapterTitle={`第 ${chapter.number} 章：${chapter.title}`} />
          </section>

          {/* Prev / Next Chapter Navigation */}
          <nav
            aria-label="上下章切换"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800"
          >
            {prev ? (
              <Link
                to={`/chapter/${prev.slug}`}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 hover:border-pink-400 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">上一章</div>
                  <div className="truncate text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    第 {prev.number} 章：{prev.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                to={`/chapter/${next.slug}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 hover:border-pink-400 transition-colors text-right sm:text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">下一章</div>
                  <div className="truncate text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    第 {next.number} 章：{next.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-pink-600 dark:text-pink-400" />
              </Link>
            ) : (
              <Link
                to="/checklist"
                className="flex items-center justify-between gap-3 rounded-2xl ig-gradient p-4 text-white shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-white/80">全部课程读完</div>
                  <div className="truncate text-sm font-bold">去勾选 22 项实战任务清单</div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}
          </nav>
        </article>

        {/* Desktop Right Sticky TOC */}
        <aside className="hidden xl:block w-60 shrink-0">
          <div className="sticky top-[4.5rem] rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17181e] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-800 dark:text-zinc-200">
              <span>本章目录</span>
              <span className="ig-gradient-text">{readProgress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="ig-gradient h-full transition-all duration-150"
                style={{ width: `${readProgress}%` }}
              />
            </div>
            <ul className="space-y-1 max-h-[65vh] overflow-y-auto clean-scroll pr-1">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpToSection(item.id)}
                    className="w-full rounded-lg px-2 py-1.5 text-left text-xs text-zinc-600 dark:text-zinc-400 hover:bg-white dark:hover:bg-[#1c1e26] hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-pointer leading-snug"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};
