import { getCollection, type CollectionEntry } from 'astro:content';
import { selectVisibleQuestions, sortQuestions } from './visibility';
import { validateQuestionSet } from './validation';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseFrontmatter } from '@astrojs/markdown-remark';

export type Question = CollectionEntry<'questions'>;
export const isContentPreview = import.meta.env.DEV || __CONTENT_PREVIEW__;

let visibleCache: Promise<Question[]> | undefined;

/**
 * 表示対象の問題。ビルド中は全ページで同じ結果になるため、1回だけ読み込んで検証する
 * （ページごとに全問の解析をやり直すとビルドが遅くなる）。開発サーバーでは毎回読む。
 */
export async function getVisibleQuestions(): Promise<Question[]> {
  if (import.meta.env.DEV) return loadVisibleQuestions();
  visibleCache ??= loadVisibleQuestions();
  return [...(await visibleCache)];
}

async function loadVisibleQuestions(): Promise<Question[]> {
  const collection = await getCollection('questions');
  // Content Collectionsのbodyは末尾改行を正規化するため、コピー用本文は原本から読む。
  const entries = await Promise.all(
    collection.map(async (entry) => ({
      ...entry,
      body: parseFrontmatter(
        await readFile(
          path.resolve('src/content/questions', entry.id + '.md'),
          'utf8',
        ),
      ).content,
    })),
  );
  validateQuestionSet(
    entries.map((entry) => ({ ...entry, body: entry.body ?? '' })),
  );
  return sortQuestions(selectVisibleQuestions(entries, isContentPreview));
}
