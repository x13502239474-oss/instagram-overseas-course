import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Clock,
  Download,
  PenLine,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CHAPTERS } from '../data/courseIndex';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { useLearningStore } from '../store/useLearningStore';
import { searchCourseContent } from '../utils/search';

type HubTab = 'search' | 'bookmarks' | 'notes' | 'glossary';

export const LearningHubPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as HubTab) || 'search';
  const [activeTab, setActiveTab] = useState<HubTab>(
    ['search', 'bookmarks', 'notes', 'glossary'].includes(initialTab)
      ? initialTab
      : 'search'
  );

  const [query, setQuery] = useState('');
  const [noteChapterSlug, setNoteChapterSlug] = useState(CHAPTERS[0].slug);
  const [noteDraft, setNoteDraft] = useState('');

  const {
    bookmarks,
    notes,
    recentHistory,
    removeBookmark,
    upsertNote,
    deleteNote,
    exportNotesMarkdown,
    resetProgress,
  } = useLearningStore();

  const searchResults = useMemo(() => searchCourseContent(query), [query]);

  const switchTab = (tab: HubTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDraft.trim()) return;
    const ch = CHAPTERS.find((c) => c.slug === noteChapterSlug) ?? CHAPTERS[0];
    upsertNote(ch.slug, `第 ${ch.number} 章：${ch.title}`, noteDraft);
    setNoteDraft('');
  };

  const handleExportMd = () => {
    const md = exportNotesMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'instagram-course-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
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
              个人学习中心
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              所有收藏、笔记与学习记录均保存在本地设备，无需注册账号，支持导出 Markdown
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportMd}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#17181e] px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-pink-400 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
              <span>导出笔记 (.md)</span>
            </button>
          </div>
        </div>

        {/* 4 Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#17181e] p-1.5">
          {(
            [
              { key: 'search', label: '全文搜索', Icon: Search },
              { key: 'bookmarks', label: `重点收藏 (${bookmarks.length})`, Icon: Bookmark },
              { key: 'notes', label: `个人笔记 (${notes.length})`, Icon: PenLine },
              { key: 'glossary', label: '术语与记录', Icon: Clock },
            ] as const
          ).map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => switchTab(key)}
              className={`flex-1 min-w-[120px] min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === key
                  ? 'ig-gradient text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: Full-Text Search */}
        {activeTab === 'search' && (
          <section className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索全部 7 章内容、实操步骤、术语或指标（如：Boost、ManyChat、Save Rate、4:5、$54,000）..."
                className="w-full min-h-[48px] rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#17181e] pl-10 pr-4 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-pink-500 focus:outline-none"
              />
            </div>

            {!query.trim() ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17181e] p-5 space-y-3">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  热门检索词快捷点选：
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Boost',
                    '九宫格',
                    '4:5',
                    'Reels',
                    'Partnership',
                    'ManyChat',
                    '收藏率',
                    'Save Rate',
                    'DDP',
                    'MOQ',
                  ].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setQuery(kw)}
                      className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1c1e26] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-pink-400 cursor-pointer"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                没有找到与 “{query}” 匹配的内容，试试更短的关键词（如 DM、轮播、苹果税）。
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  共找到 {searchResults.length} 条相关结果：
                </div>
                {searchResults.map((hit) => (
                  <Link
                    key={hit.id}
                    to={hit.to}
                    className="block rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 hover:border-pink-400 transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-pink-600 dark:text-pink-400">
                        {hit.subtitle}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
                    </div>
                    <div className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                      {hit.title}
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {hit.snippet}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Tab 2: Bookmarks */}
        {activeTab === 'bookmarks' && (
          <section className="space-y-3">
            {bookmarks.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-8 text-center space-y-3">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  暂无重点知识收藏。阅读任意章节小节时点击右上角“收藏”按钮即可加入这里。
                </p>
                <Link
                  to="/catalog"
                  className="ig-gradient inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                >
                  去阅读课程章节
                </Link>
              </div>
            ) : (
              bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4"
                >
                  <Link
                    to={`/chapter/${bm.chapterSlug}#${bm.sectionId}`}
                    className="min-w-0 flex-1 space-y-1"
                  >
                    <div className="text-xs font-semibold text-pink-600 dark:text-pink-400">
                      第 {bm.chapterNumber} 章 · {bm.chapterTitle}
                    </div>
                    <div className="text-base font-bold text-zinc-900 dark:text-zinc-100 hover:underline">
                      {bm.sectionTitle}
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      {bm.excerpt}
                    </p>
                  </Link>

                  <button
                    type="button"
                    onClick={() => removeBookmark(bm.id)}
                    aria-label="删除收藏"
                    className="touch-target flex shrink-0 items-center justify-center rounded-xl text-zinc-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </section>
        )}

        {/* Tab 3: Notes */}
        {activeTab === 'notes' && (
          <section className="space-y-5">
            <form
              onSubmit={handleAddNote}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 sm:p-5 space-y-3"
            >
              <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                新建学习笔记
              </div>
              <select
                value={noteChapterSlug}
                onChange={(e) => setNoteChapterSlug(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#121318] px-3 py-2.5 text-sm text-zinc-900 dark:text-zinc-100"
              >
                {CHAPTERS.map((ch) => (
                  <option key={ch.slug} value={ch.slug}>
                    第 {ch.number} 章：{ch.title}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="写下你的总结、产品实拍清单或投放想法..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#121318] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100"
              />
              <button
                type="submit"
                disabled={!noteDraft.trim()}
                className="ig-gradient inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:opacity-45 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>保存笔记</span>
              </button>
            </form>

            {notes.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                还没有任何笔记，在上方或各章节底部即可随时记笔记。
              </div>
            ) : (
              <div className="space-y-3">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/chapter/${n.chapterSlug}`}
                        className="text-xs font-bold text-pink-600 dark:text-pink-400 hover:underline"
                      >
                        {n.chapterTitle}
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteNote(n.id)}
                        aria-label="删除笔记"
                        className="text-zinc-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-line">
                      {n.content}
                    </p>
                    <div className="text-[11px] text-zinc-400">
                      更新于 {new Date(n.updatedAt).toLocaleString('zh-CN')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Tab 4: Recent History + Glossary + Reset */}
        {activeTab === 'glossary' && (
          <section className="space-y-6">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                  最近学习记录
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('确定清空本地学习进度、收藏与笔记吗？')) {
                      resetProgress();
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-rose-600 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  重置本地数据
                </button>
              </div>

              {recentHistory.length === 0 ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  暂无阅读记录，打开任意章节即可自动记录。
                </p>
              ) : (
                <div className="space-y-2">
                  {recentHistory.map((item) => (
                    <Link
                      key={item.chapterSlug}
                      to={`/chapter/${item.chapterSlug}${
                        item.sectionId ? `#${item.sectionId}` : ''
                      }`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121318] px-3.5 py-2.5 hover:border-pink-400 transition-colors"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 truncate">
                        第 {item.chapterNumber} 章：{item.chapterTitle}
                      </span>
                      <span className="shrink-0 text-[11px] text-zinc-400">
                        {new Date(item.visitedAt).toLocaleDateString('zh-CN')}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                IG 投流核心专业术语白话词典（{GLOSSARY_ENTRIES.length} 词）
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {GLOSSARY_ENTRIES.map((g) => (
                  <div
                    key={g.enTerm}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-zinc-950 dark:text-white">
                        {g.term}
                      </span>
                      <span className="rounded bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                        {g.category}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-pink-600 dark:text-pink-400">
                      {g.enTerm}
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {g.plainDefinition}
                    </p>
                    <div className="pt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      <strong>实操提示：</strong>
                      {g.b2bContext}
                    </div>
                    <Link
                      to={`/chapter/${g.chapterSlug}`}
                      className="inline-block text-[11px] font-semibold text-pink-600 dark:text-pink-400 hover:underline"
                    >
                      查看所属章节 →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
};
