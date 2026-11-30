import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { Root } from 'mdast';
import { parseArticleBody } from './markdown-export';
import { renderSection } from './render-section';
import { examStages, subjectOrder, subjects } from './taxonomy';

/**
 * 科目・分野ページの冒頭に出す説明文。
 * `src/content/guides/<kind>/<slug>.md`（frontmatterなし、見出しはH3のみ）。
 * 最初のH3より前を導入文として常に表示し、以降は折りたたみに入れる。
 */
export type GuideKind = 'subjects' | 'topics';
export const guidesRoot = path.join(process.cwd(), 'src/content/guides');

export function guideSlugs(kind: GuideKind, root = guidesRoot): string[] {
  const dir = path.join(root, kind);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -3))
    .sort();
}

export function parseGuide(markdown: string): { lead: Root; rest: Root } {
  const tree = parseArticleBody(markdown);
  for (const node of tree.children) {
    if (node.type === 'heading' && node.depth !== 3)
      throw new Error('説明文の見出しはH3だけにしてください');
  }
  const split = tree.children.findIndex((node) => node.type === 'heading');
  const cut = split === -1 ? tree.children.length : split;
  if (cut === 0) throw new Error('説明文は導入の段落から始めてください');
  return {
    lead: { type: 'root', children: tree.children.slice(0, cut) },
    rest: { type: 'root', children: tree.children.slice(cut) },
  };
}

export async function renderGuide(
  kind: GuideKind,
  slug: string,
  root = guidesRoot,
): Promise<{ lead: string; rest: string } | undefined> {
  const file = path.join(root, kind, `${slug}.md`);
  if (!existsSync(file)) return undefined;
  const { lead, rest } = parseGuide(readFileSync(file, 'utf8'));
  return {
    lead: await renderSection({ tree: lead }),
    rest: rest.children.length ? await renderSection({ tree: rest }) : '',
  };
}

type StatsEntry = {
  data: { year: number; subject: keyof typeof subjects };
};

/** 収録問題の内訳を1文にする。例: 「…二次試験 電力・管理で27問が該当します（2013〜2025年度のうち13年度で出題）。」 */
export function questionStatsText(questions: StatsEntry[]): string {
  if (questions.length === 0) return '';
  const counts = new Map<keyof typeof subjects, number>();
  for (const { data } of questions)
    counts.set(data.subject, (counts.get(data.subject) ?? 0) + 1);
  const parts = [...counts]
    .sort(([a], [b]) => subjectOrder(a) - subjectOrder(b))
    .map(([subject, count]) => {
      const { label, stage } = subjects[subject];
      return `${examStages[stage].label} ${label}で${count}問`;
    });
  const years = [...new Set(questions.map(({ data }) => data.year))].sort();
  const first = years[0]!;
  const last = years.at(-1)!;
  const span =
    first === last
      ? `${first}年度`
      : `${first}〜${last}年度のうち${years.length}年度で出題`;
  return `このサイトの収録問題では、${parts.join('、')}が該当します（${span}）。`;
}
