/**
 * 独自解説がまだ無い問題を、優先順に一覧する。
 *
 *   npm run explain:todo                       # 上位20件
 *   npm run explain:todo -- --limit 50
 *   npm run explain:todo -- --stage primary    # primary | secondary
 *   npm run explain:todo -- --subject power-management
 *   npm run explain:todo -- --topic load-characteristics
 *
 * 優先順：
 *   1. 解説記事の relatedQuestions に挙がっている問題（記事と相互リンクできる）
 *   2. 解説記事と同じ分野（topics）の問題
 *   3. 公式解答がある問題（答えを照合できる）
 *   4. 新しい年度
 */
import {
  readArticleSources,
  readQuestionSources,
} from '../src/lib/content-files';
import { isPublicArticle, articlesForQuestion } from '../src/lib/article-model';
import { hasOriginalExplanation } from '../src/lib/question-indexing';
import { isPublicQuestion } from '../src/lib/visibility';
import { extractSections } from '../src/lib/markdown-export';
import { subjects, topics } from '../src/lib/taxonomy';

function option(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const limit = Number(option('limit') ?? 20);
const stage = option('stage');
const subject = option('subject');
const topic = option('topic');

const allQuestions = await readQuestionSources();
const questions = allQuestions.filter((entry) => isPublicQuestion(entry.data));
const articles = (await readArticleSources(undefined, allQuestions)).filter(
  (entry) => isPublicArticle(entry.data),
);
const explained = questions.filter((entry) =>
  hasOriginalExplanation(entry.body),
);

// 公開記事の関連問題が属する分野
const articleTopics = new Set(
  questions
    .filter((question) =>
      articles.some((article) =>
        article.data.relatedQuestions.includes(question.id),
      ),
    )
    .flatMap((question) => question.data.topics),
);

const candidates = questions
  .filter((entry) => !hasOriginalExplanation(entry.body))
  .filter((entry) => !stage || entry.data.examStage === stage)
  .filter((entry) => !subject || entry.data.subject === subject)
  .filter(
    (entry) =>
      !topic || (entry.data.topics as readonly string[]).includes(topic),
  )
  .map((entry) => {
    const linked = articlesForQuestion(entry.id, articles).map(
      (article) => article.id,
    );
    const sameTopic = entry.data.topics.some((value) =>
      articleTopics.has(value),
    );
    const hasAnswer = Boolean(extractSections(entry.body).answer);
    const score =
      (linked.length ? 100 : 0) +
      (sameTopic ? 30 : 0) +
      (hasAnswer ? 10 : 0) +
      (entry.data.year - 2000) / 100;
    return { entry, linked, hasAnswer, score };
  })
  .sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id));

console.log(
  `独自解説：${explained.length} / ${questions.length}問（未解説 ${questions.length - explained.length}問、条件に合う候補 ${candidates.length}問）\n`,
);
for (const { entry, linked, hasAnswer } of candidates.slice(0, limit)) {
  const notes = [
    subjects[entry.data.subject].label,
    entry.data.topics.map((value) => topics[value].label).join('・'),
    hasAnswer ? '' : '公式解答なし',
    linked.length ? `記事: ${linked.join(', ')}` : '',
  ].filter(Boolean);
  console.log(`${entry.id}\n  ${entry.data.title}\n  ${notes.join(' / ')}`);
}
