import React from 'react';
import { CourseTable } from '../../types/course';

export const ResponsiveTable: React.FC<{ table: CourseTable }> = ({ table }) => {
  return (
    <div className="my-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#17181e] overflow-hidden">
      {table.caption && (
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#1c1e26] px-4 py-2.5">
          <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            {table.caption}
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400 sm:hidden">
            可左右滑动查看 →
          </span>
        </div>
      )}
      <div className="overflow-x-auto clean-scroll">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#1c1e26]/70">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-zinc-700 dark:text-zinc-300"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="align-top transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 leading-relaxed whitespace-pre-line ${
                      cIdx === 0
                        ? 'font-semibold text-zinc-900 dark:text-zinc-100 min-w-[140px]'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
