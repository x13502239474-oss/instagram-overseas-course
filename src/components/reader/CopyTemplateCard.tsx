import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CopyTemplate } from '../../types/course';

export const CopyTemplateCard: React.FC<{ template: CopyTemplate }> = ({ template }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(template.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = template.content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="my-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17181e] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1c1e26] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="ig-gradient rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {template.badge}
          </span>
          <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {template.title}
          </h4>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>已复制模板</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>一键复制</span>
            </>
          )}
        </button>
      </div>
      <div className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400 border-b border-zinc-200/70 dark:border-zinc-800/70">
        {template.context}
      </div>
      <pre className="overflow-x-auto clean-scroll p-4 text-[13px] leading-relaxed font-mono text-zinc-900 dark:text-zinc-100 whitespace-pre-wrap break-words bg-white/70 dark:bg-[#121318]">
        {template.content}
      </pre>
      {template.notes && (
        <div className="border-t border-zinc-200/70 dark:border-zinc-800/70 px-4 py-2.5 text-xs text-zinc-600 dark:text-zinc-400">
          💡 {template.notes}
        </div>
      )}
    </div>
  );
};
