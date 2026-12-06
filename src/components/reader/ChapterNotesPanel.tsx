import React, { useState } from 'react';
import { Bookmark, PenLine, Plus, Trash2 } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface ChapterNotesPanelProps {
  chapterSlug: string;
  chapterTitle: string;
}

export const ChapterNotesPanel: React.FC<ChapterNotesPanelProps> = ({
  chapterSlug,
  chapterTitle,
}) => {
  const { notes, bookmarks, upsertNote, deleteNote, removeBookmark } = useLearningStore();
  const [draft, setDraft] = useState('');

  const chapterNotes = notes.filter((n) => n.chapterSlug === chapterSlug);
  const chapterBookmarks = bookmarks.filter((b) => b.chapterSlug === chapterSlug);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    upsertNote(chapterSlug, chapterTitle, draft);
    setDraft('');
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17181e] p-4 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PenLine className="h-5 w-5 text-pink-600 dark:text-pink-400" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
            本章学习笔记（自动保存至本地设备）
          </h3>
        </div>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {chapterNotes.length} 条笔记
        </span>
      </div>

      <form onSubmit={handleSave} className="space-y-3">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          placeholder="记录本章对你最有启发的要点、自家产品的定位思路或待执行细节..."
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-pink-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="ig-gradient inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm disabled:opacity-45 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          保存本章笔记
        </button>
      </form>

      {chapterNotes.length > 0 && (
        <div className="space-y-2.5">
          {chapterNotes.map((note) => (
            <div
              key={note.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1c1e26] p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-line">
                  {note.content}
                </p>
                <button
                  type="button"
                  onClick={() => deleteNote(note.id)}
                  aria-label="删除笔记"
                  className="touch-target flex items-center justify-center rounded-lg text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-1.5 text-[11px] text-zinc-400">
                更新于 {new Date(note.updatedAt).toLocaleString('zh-CN')}
              </div>
            </div>
          ))}
        </div>
      )}

      {chapterBookmarks.length > 0 && (
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            <Bookmark className="h-3.5 w-3.5 text-pink-600 dark:text-pink-400" />
            <span>本章已收藏小节（{chapterBookmarks.length}）</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {chapterBookmarks.map((bm) => (
              <div
                key={bm.id}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1c1e26] px-2.5 py-1.5 text-xs"
              >
                <a
                  href={`#/chapter/${bm.chapterSlug}#${bm.sectionId}`}
                  className="font-medium text-zinc-800 dark:text-zinc-200 hover:underline"
                >
                  {bm.sectionTitle}
                </a>
                <button
                  type="button"
                  onClick={() => removeBookmark(bm.id)}
                  aria-label="移除收藏"
                  className="text-zinc-400 hover:text-rose-500 cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
