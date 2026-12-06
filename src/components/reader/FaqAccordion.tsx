import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../../types/course';

export const FaqAccordion: React.FC<{ items: FaqItem[] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full min-h-[52px] items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Q{idx + 1}. {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-pink-600 dark:text-pink-400' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-zinc-100 dark:border-zinc-800 px-4 py-3.5 space-y-2 text-sm leading-relaxed">
                <p className="text-zinc-600 dark:text-zinc-400">
                  <strong className="text-zinc-800 dark:text-zinc-200">常见原因：</strong>
                  {item.cause}
                </p>
                <p className="text-zinc-800 dark:text-zinc-200">
                  <strong className="text-pink-700 dark:text-pink-400">处理办法：</strong>
                  {item.solution}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
