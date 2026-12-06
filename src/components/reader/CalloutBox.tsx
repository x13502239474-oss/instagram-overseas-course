import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Lightbulb, ShieldAlert } from 'lucide-react';
import { CalloutKind, CourseCallout } from '../../types/course';

const KIND_STYLES: Record<
  CalloutKind,
  {
    wrapper: string;
    badge: string;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  'verified-2026': {
    wrapper:
      'border-purple-200/80 bg-purple-50/70 dark:border-purple-500/30 dark:bg-purple-950/25',
    badge: 'bg-purple-600 text-white dark:bg-purple-500',
    label: '平台规则核实',
    Icon: CheckCircle2,
  },
  'scope-note': {
    wrapper:
      'border-sky-200/80 bg-sky-50/70 dark:border-sky-500/30 dark:bg-sky-950/25',
    badge: 'bg-sky-600 text-white dark:bg-sky-500',
    label: '适用范围与权限',
    Icon: Info,
  },
  'benchmark-note': {
    wrapper:
      'border-amber-200/80 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-950/25',
    badge: 'bg-amber-600 text-white dark:bg-amber-500',
    label: '参考基准说明',
    Icon: ShieldAlert,
  },
  warning: {
    wrapper:
      'border-rose-200/80 bg-rose-50/80 dark:border-rose-500/30 dark:bg-rose-950/25',
    badge: 'bg-rose-600 text-white dark:bg-rose-500',
    label: '避坑警示',
    Icon: AlertTriangle,
  },
  tip: {
    wrapper:
      'border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-950/25',
    badge: 'bg-emerald-600 text-white dark:bg-emerald-500',
    label: '实战心法',
    Icon: Lightbulb,
  },
};

export const CalloutBox: React.FC<{ callout: CourseCallout }> = ({ callout }) => {
  const style = KIND_STYLES[callout.kind];
  const Icon = style.Icon;

  return (
    <div
      className={`my-4 rounded-xl border p-4 sm:p-5 transition-colors ${style.wrapper}`}
      role="note"
    >
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {style.label}
        </span>
        <h4 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {callout.title}
        </h4>
      </div>
      <div className="space-y-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-line">
        {callout.body}
      </div>
    </div>
  );
};
