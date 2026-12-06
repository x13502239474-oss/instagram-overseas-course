import { CHAPTERS } from '../data/courseIndex';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { CHECKLIST_TASKS } from '../data/checklist';

export interface SearchHit {
  id: string;
  kind: 'chapter' | 'glossary' | 'checklist';
  title: string;
  subtitle: string;
  snippet: string;
  to: string;
}

function buildSnippet(text: string, query: string, maxLen = 120): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, maxLen) + (text.length > maxLen ? '…' : '');
  const start = Math.max(0, idx - 30);
  const end = Math.min(text.length, idx + query.length + 70);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return `${prefix}${text.slice(start, end)}${suffix}`;
}

export function searchCourseContent(rawQuery: string): SearchHit[] {
  const query = rawQuery.trim();
  if (!query) return [];
  const q = query.toLowerCase();
  const hits: SearchHit[] = [];

  for (const ch of CHAPTERS) {
    // 1. Chapter title / subtitle / objectives
    const headBlob = `${ch.title} ${ch.subtitle} ${ch.deliverable} ${ch.learningObjectives.join(' ')}`;
    if (headBlob.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-head-${ch.slug}`,
        kind: 'chapter',
        title: `第 ${ch.number} 章：${ch.title}`,
        subtitle: '章节总览与学习目标',
        snippet: buildSnippet(headBlob, query),
        to: `/chapter/${ch.slug}`,
      });
    }

    // 2. Foundations concepts
    for (const concept of ch.foundations.concepts) {
      const cBlob = `${concept.term} ${concept.enTerm ?? ''} ${concept.plainExplain} ${concept.whyItMatters}`;
      if (cBlob.toLowerCase().includes(q)) {
        hits.push({
          id: `hit-concept-${ch.slug}-${concept.term}`,
          kind: 'chapter',
          title: `${concept.term}（第 ${ch.number} 章）`,
          subtitle: '基础概念解析',
          snippet: buildSnippet(`${concept.plainExplain} ${concept.whyItMatters}`, query),
          to: `/chapter/${ch.slug}#sec-foundations`,
        });
      }
    }

    // 3. DeepDive sections
    for (const sec of ch.deepDive) {
      const parts: string[] = [
        sec.title,
        ...sec.paragraphs,
        ...(sec.bullets ?? []),
        ...(sec.table ? [sec.table.caption ?? '', ...sec.table.headers, ...sec.table.rows.flat()] : []),
        ...(sec.callouts ? sec.callouts.map((c) => `${c.title} ${c.body}`) : []),
        ...(sec.comparisons
          ? sec.comparisons.map((cp) => `${cp.label} ${cp.leftTitle} ${cp.leftText} ${cp.rightTitle} ${cp.rightText}`)
          : []),
        ...(sec.copyTemplates ? sec.copyTemplates.map((t) => `${t.title} ${t.content}`) : []),
      ];
      const secBlob = parts.join(' ');
      if (secBlob.toLowerCase().includes(q)) {
        hits.push({
          id: `hit-sec-${ch.slug}-${sec.id}`,
          kind: 'chapter',
          title: sec.title,
          subtitle: `第 ${ch.number} 章 · 详细知识讲解`,
          snippet: buildSnippet(secBlob, query),
          to: `/chapter/${ch.slug}#${sec.id}`,
        });
      }
    }

    // 4. Practical steps
    for (const block of ch.practicalSteps) {
      const pBlob = [
        block.title,
        block.summary,
        ...block.steps.map(
          (s) =>
            `${s.title} ${s.why} ${s.entryPath} ${s.settings} ${s.expectedResult} ${s.verifySuccess} ${s.troubleshooting}`
        ),
      ].join(' ');
      if (pBlob.toLowerCase().includes(q)) {
        hits.push({
          id: `hit-prac-${ch.slug}-${block.id}`,
          kind: 'chapter',
          title: block.title,
          subtitle: `第 ${ch.number} 章 · 实际操作教程`,
          snippet: buildSnippet(pBlob, query),
          to: `/chapter/${ch.slug}#${block.id}`,
        });
      }
    }

    // 5. Real world application
    const rwBlob = `${ch.realWorldApplication.scenarioTitle} ${ch.realWorldApplication.context} ${ch.realWorldApplication.walkthrough.join(' ')} ${ch.realWorldApplication.whyItWorks}`;
    if (rwBlob.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-rw-${ch.slug}`,
        kind: 'chapter',
        title: ch.realWorldApplication.scenarioTitle,
        subtitle: `第 ${ch.number} 章 · 实际应用场景`,
        snippet: buildSnippet(rwBlob, query),
        to: `/chapter/${ch.slug}#sec-application`,
      });
    }

    // 6. FAQ
    for (let i = 0; i < ch.faq.length; i++) {
      const f = ch.faq[i];
      const fBlob = `${f.question} ${f.cause} ${f.solution}`;
      if (fBlob.toLowerCase().includes(q)) {
        hits.push({
          id: `hit-faq-${ch.slug}-${i}`,
          kind: 'chapter',
          title: f.question,
          subtitle: `第 ${ch.number} 章 · 常见问题`,
          snippet: buildSnippet(`${f.cause} ${f.solution}`, query),
          to: `/chapter/${ch.slug}#sec-faq`,
        });
      }
    }
  }

  for (const g of GLOSSARY_ENTRIES) {
    const gBlob = `${g.term} ${g.enTerm} ${g.category} ${g.plainDefinition} ${g.b2bContext}`;
    if (gBlob.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-gloss-${g.enTerm}`,
        kind: 'glossary',
        title: `${g.term} (${g.enTerm})`,
        subtitle: `专业术语 · ${g.category}`,
        snippet: buildSnippet(`${g.plainDefinition} ${g.b2bContext}`, query),
        to: `/chapter/${g.chapterSlug}`,
      });
    }
  }

  for (const t of CHECKLIST_TASKS) {
    const tBlob = `${t.title} ${t.detail} ${t.tag}`;
    if (tBlob.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-task-${t.id}`,
        kind: 'checklist',
        title: t.title,
        subtitle: `实战清单 · ${t.tag}`,
        snippet: buildSnippet(t.detail, query),
        to: '/checklist',
      });
    }
  }

  return hits.slice(0, 50);
}
