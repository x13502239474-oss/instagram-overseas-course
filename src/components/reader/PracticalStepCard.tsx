import React from 'react';
import {
  CheckSquare,
  Compass,
  Eye,
  HelpCircle,
  Settings,
  Wrench,
} from 'lucide-react';
import { PracticalStepItem } from '../../types/course';

export const PracticalStepCard: React.FC<{ step: PracticalStepItem }> = ({ step }) => {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] p-4 sm:p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="ig-gradient flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white mt-0.5">
          {step.stepNumber}
        </div>
        <div>
          <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
            {step.title}
          </h4>
          <p className="mt-1 flex items-start gap-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            <HelpCircle className="h-4 w-4 shrink-0 text-pink-600 dark:text-pink-400 mt-0.5" />
            <span>
              <strong className="text-zinc-800 dark:text-zinc-200">为什么需要：</strong>
              {step.why}
            </span>
          </p>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="rounded-lg bg-zinc-50 dark:bg-[#1c1e26] px-3.5 py-2.5 border border-zinc-200/70 dark:border-zinc-800">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-700 dark:text-purple-400 mb-1">
            <Compass className="h-3.5 w-3.5" />
            <span>操作入口与菜单路径</span>
          </div>
          <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">{step.entryPath}</p>
        </div>

        <div className="rounded-lg bg-zinc-50 dark:bg-[#1c1e26] px-3.5 py-2.5 border border-zinc-200/70 dark:border-zinc-800">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-700 dark:text-pink-400 mb-1">
            <Settings className="h-3.5 w-3.5" />
            <span>需要设置什么（具体动作）</span>
          </div>
          <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed whitespace-pre-line">
            {step.settings}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 px-3.5 py-2.5 border border-emerald-200/70 dark:border-emerald-800/40">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
              <Eye className="h-3.5 w-3.5" />
              <span>操作后应该看到什么</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {step.expectedResult}
            </p>
          </div>

          <div className="rounded-lg bg-sky-50/60 dark:bg-sky-950/20 px-3.5 py-2.5 border border-sky-200/70 dark:border-sky-800/40">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 mb-1">
              <CheckSquare className="h-3.5 w-3.5" />
              <span>如何判断操作成功</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {step.verifySuccess}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-amber-50/60 dark:bg-amber-950/20 px-3.5 py-2.5 border border-amber-200/70 dark:border-amber-800/40">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-400 mb-1">
            <Wrench className="h-3.5 w-3.5" />
            <span>遇到问题如何处理</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {step.troubleshooting}
          </p>
        </div>
      </div>
    </div>
  );
};
