import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, ListChecks } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { STAGES } from '../data/stages';
import { CHECKLIST_TASKS } from '../data/checklist';
import { useLearningStore } from '../store/useLearningStore';

export const ChecklistPage: React.FC = () => {
  const { completedTasks, toggleTask } = useLearningStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');

  const total = CHECKLIST_TASKS.length;
  const doneCount = completedTasks.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <Link
            to="/"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回首页工作台
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="ig-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <ListChecks className="h-5 w-5" />
              </span>
              <div>
                <h1 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                  Instagram 投流实战执行清单
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  全部任务严格提炼自 Vol. 05 原始教程实操步骤，已完成 {doneCount} / {total} 项（{pct}%）
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#17181e] p-1">
              {(
                [
                  { key: 'all', label: '全部' },
                  { key: 'pending', label: '待完成' },
                  { key: 'done', label: '已完成' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    filter === tab.key
                      ? 'ig-gradient text-white'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="ig-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="space-y-5">
          {STAGES.map((stage) => {
            const stageTasks = CHECKLIST_TASKS.filter((t) => t.stageId === stage.id);
            const stageDoneCount = stageTasks.filter((t) =>
              completedTasks.includes(t.id)
            ).length;

            const filteredTasks = stageTasks.filter((t) => {
              const isDone = completedTasks.includes(t.id);
              if (filter === 'done') return isDone;
              if (filter === 'pending') return !isDone;
              return true;
            });

            if (filteredTasks.length === 0) return null;

            return (
              <section
                key={stage.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#1c1e26] px-4 py-3">
                  <div>
                    <div className="text-[11px] font-bold text-pink-600 dark:text-pink-400">
                      {stage.badge}
                    </div>
                    <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                      {stage.title}
                    </h2>
                  </div>
                  <span className="rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-3 py-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {stageDoneCount} / {stageTasks.length}
                  </span>
                </div>

                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {filteredTasks.map((task) => {
                    const checked = completedTasks.includes(task.id);
                    return (
                      <div
                        key={task.id}
                        className={`flex items-start gap-3 p-4 transition-colors ${
                          checked ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          aria-label={checked ? '取消勾选任务' : '勾选完成任务'}
                          className="touch-target flex shrink-0 items-center justify-center rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                        >
                          {checked ? (
                            <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-6 w-6" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                              {task.tag}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            className={`text-left text-sm sm:text-base font-bold cursor-pointer ${
                              checked
                                ? 'line-through text-zinc-400 dark:text-zinc-500'
                                : 'text-zinc-900 dark:text-zinc-100'
                            }`}
                          >
                            {task.title}
                          </button>
                          <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {task.detail}
                          </p>
                          <Link
                            to={`/chapter/${task.chapterSlug}#${task.sectionId}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-pink-600 dark:text-pink-400 hover:underline pt-0.5"
                          >
                            <span>回看对应章节详解</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
};
