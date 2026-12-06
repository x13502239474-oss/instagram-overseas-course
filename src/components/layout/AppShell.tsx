import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Download,
  Home,
  ListChecks,
  Menu,
  Moon,
  Search,
  Share,
  Sparkles,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import { STAGES } from '../../data/stages';
import { CHAPTERS, CHAPTERS_BY_SLUG } from '../../data/courseIndex';
import { useLearningStore } from '../../store/useLearningStore';
import { usePwaInstall } from '../../hooks/usePwaInstall';

interface AppShellProps {
  children: React.ReactNode;
  activeChapterSlug?: string;
}

export const AppShell: React.FC<AppShellProps> = ({ children, activeChapterSlug }) => {
  const { completedChapters, theme, toggleTheme } = useLearningStore();
  const { isInstalled, isIosSafari, triggerInstall } = usePwaInstall();
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [installModal, setInstallModal] = useState<'none' | 'ios' | 'manual'>('none');
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(STAGES.map((s) => [s.id, true]))
  );

  // Close drawer when route changes
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const handleInstallClick = async () => {
    const res = await triggerInstall();
    if (res === 'ios-guide') setInstallModal('ios');
    else if (res === 'manual-guide') setInstallModal('manual');
  };

  const progressPct = Math.round((completedChapters.length / CHAPTERS.length) * 100);

  const renderCourseTree = () => (
    <div className="space-y-3">
      {STAGES.map((stage) => {
        const isOpen = expandedStages[stage.id] ?? true;
        return (
          <div key={stage.id} className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-[#17181e] overflow-hidden">
            <button
              type="button"
              onClick={() => toggleStage(stage.id)}
              className="flex w-full min-h-[44px] items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-pink-600 dark:text-pink-400 truncate">
                  {stage.badge}
                </div>
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                  {stage.title}
                </div>
              </div>
              {isOpen ? (
                <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
              )}
            </button>

            {isOpen && (
              <div className="border-t border-zinc-100 dark:border-zinc-800/80 p-1.5 space-y-1">
                {stage.chapterSlugs.map((slug) => {
                  const ch = CHAPTERS_BY_SLUG[slug];
                  if (!ch) return null;
                  const isActive = activeChapterSlug === slug || location.pathname === `/chapter/${slug}`;
                  const isDone = completedChapters.includes(slug);
                  return (
                    <Link
                      key={slug}
                      to={`/chapter/${slug}`}
                      className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                        isActive
                          ? 'ig-gradient-soft border border-pink-300/70 dark:border-pink-500/40 font-semibold text-zinc-950 dark:text-white'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                              isActive
                                ? 'ig-gradient text-white'
                                : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                            }`}
                          >
                            {ch.number}
                          </span>
                        )}
                      </span>
                      <span className="leading-snug">{ch.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0f1014] text-zinc-900 dark:text-zinc-100">
      {/* Sticky Top Header with iPhone safe-area-inset-top */}
      <header className="sticky top-0 z-40 safe-top safe-x border-b border-zinc-200/80 dark:border-zinc-800 bg-white/90 dark:bg-[#0f1014]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="打开课程目录抽屉"
              className="touch-target flex lg:hidden items-center justify-center rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <span className="ig-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold tracking-tight text-zinc-950 dark:text-white">
                  Instagram 海外社媒实战课程
                </div>
                <div className="hidden sm:block text-[11px] text-zinc-500 dark:text-zinc-400">
                  已完成 {completedChapters.length}/{CHAPTERS.length} 章 · 进度 {progressPct}%
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Top Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: '/', label: '首页工作台' },
              { to: '/catalog', label: '课程目录' },
              { to: '/checklist', label: '实战清单' },
              { to: '/hub', label: '学习中心' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'ig-gradient-soft text-pink-700 dark:text-pink-300 font-semibold'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <Link
              to="/hub?tab=search"
              aria-label="全文搜索"
              className="touch-target flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <Search className="h-4.5 w-4.5" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '切换浅色阅读模式' : '切换深色阅读模式'}
              className="touch-target flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#17181e] px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
                <span>{isIosSafari ? '添加到主屏幕' : '安装应用'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area + Desktop Left Sidebar */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 safe-x">
        <aside className="hidden lg:block w-72 shrink-0 border-r border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-[#121318] p-4">
          <div className="sticky top-[4.5rem] max-h-[calc(100vh-5.5rem)] overflow-y-auto clean-scroll pr-1 space-y-4">
            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                <span>整体学习进度</span>
                <span className="ig-gradient-text font-bold">{progressPct}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className="ig-gradient h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                已掌握 {completedChapters.length} / {CHAPTERS.length} 章
              </div>
            </div>

            {renderCourseTree()}
          </div>
        </aside>

        {/* Main View */}
        <main className="min-w-0 flex-1 px-3.5 py-5 sm:px-6 lg:px-8 pb-24 md:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation with safe-area-inset-bottom */}
      <nav
        aria-label="移动端底部主导航"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden safe-bottom safe-x border-t border-zinc-200/80 dark:border-zinc-800 bg-white/95 dark:bg-[#0f1014]/95 backdrop-blur-md"
      >
        <div className="grid grid-cols-4 h-14">
          {[
            { to: '/', label: '首页', Icon: Home },
            { to: '/catalog', label: '目录', Icon: BookOpen },
            { to: '/checklist', label: '清单', Icon: ListChecks },
            { to: '/hub', label: '学习中心', Icon: UserCheck },
          ].map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-pink-600 dark:text-pink-400 font-semibold'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile Slide-Over Course Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex w-[84vw] max-w-xs flex-col bg-white dark:bg-[#121318] h-full safe-top safe-bottom shadow-2xl border-r border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="ig-gradient flex h-7 w-7 items-center justify-center rounded-lg text-white">
                  <CheckSquare className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  课程多级目录
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="关闭目录抽屉"
                className="touch-target flex items-center justify-center rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto clean-scroll p-3.5 space-y-4">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    handleInstallClick();
                  }}
                  className="ig-gradient flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>{isIosSafari ? '添加到 iPhone 主屏幕' : '安装离线学习 PWA'}</span>
                </button>
              )}
              {renderCourseTree()}
            </div>
          </div>
        </div>
      )}

      {/* PWA Install Guide Modal (for iOS Safari & Manual Browsers) */}
      {installModal !== 'none' && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 safe-bottom bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {installModal === 'ios' ? '在 iPhone Safari 添加到主屏幕' : '安装本课程为独立 PWA 应用'}
              </h3>
              <button
                type="button"
                onClick={() => setInstallModal('none')}
                className="touch-target flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {installModal === 'ios' ? (
              <ol className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="ig-gradient mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">1</span>
                  <span>点击 Safari 底部工具栏的 <Share className="inline h-4 w-4 text-sky-600" /> <strong>“分享”</strong> 按钮。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="ig-gradient mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">2</span>
                  <span>向下滑动菜单，点击 <strong>“添加到主屏幕（Add to Home Screen）”</strong>。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="ig-gradient mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">3</span>
                  <span>点击右上角“添加”，即可像原生 App 一样全屏离线阅读全部 7 章课程！</span>
                </li>
              </ol>
            ) : (
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                在桌面 Chrome / Edge 地址栏右侧点击“安装图标（+）”或浏览器菜单中的“安装 Instagram 海外社媒实战学习课程”，即可离线打开并保存全部学习进度。
              </p>
            )}

            <button
              type="button"
              onClick={() => setInstallModal('none')}
              className="ig-gradient w-full min-h-[44px] rounded-xl text-sm font-semibold text-white cursor-pointer"
            >
              我知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
