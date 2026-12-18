import type { QuestionData } from './schema';
import { extractSections } from './markdown-export';
import { examStages, subjects } from './taxonomy';
import { sortQuestions } from './visibility';

type Entry = { id: string; body?: string; data: QuestionData };

export interface QuestionFacts {
  /** 「## 問題」にある図の数 */
  figures: number;
  /** 「### (1)」のような小問見出しの数 */
  parts: number;
  hasAnswer: boolean;
  hasExplanation: boolean;
}

const factsCache = new Map<string, QuestionFacts>();

/** 一覧のバッジ・問題ページの概要行に使う、本文から読み取れる事実。 */
export function questionFacts(entry: Entry): QuestionFacts {
  const cached = factsCache.get(entry.id);
  if (cached) return cached;
  const sections = extractSections(entry.body ?? '');
  const question = sections.question.markdown;
  const facts = {
    // 代替テキストに「r[m]」のような角括弧を含む図もあるため、1段の入れ子を許す。
    figures: question.match(/!\[(?:[^[\]]|\[[^\]]*\])*\]\(/g)?.length ?? 0,
    parts: question.match(/^###\s+[(（][0-9０-９]+[)）]\s*$/gm)?.length ?? 0,
    hasAnswer: Boolean(sections.answer),
    hasExplanation: Boolean(sections.explanation),
  };
  factsCache.set(entry.id, facts);
  return facts;
}

/** 公式解答の呼び方。二次試験は「公式標準解答」。 */
export function answerName(data: Pick<QuestionData, 'examStage'>): string {
  return data.examStage === 'secondary' ? '公式標準解答' : '公式解答';
}

/**
 * 画面に出す短いタイトル。frontmatterの title は「2023年度 電力・管理 問4 …」の
 * 形で年度・科目・問番号を含むため、バッジと重複する前置きを外す。
 */
export function shortTitle(title: string): string {
  const short = title
    .replace(
      /^\d{4}年度\s+(?:[一二]次試験\s+)?\S+\s+問\d+(?:\s*[(（][^)）]+[)）])?\s+/,
      '',
    )
    .trim();
  return short || title;
}

/** 「問4」「問4 (1)」 */
export function questionNumberLabel(
  data: Pick<QuestionData, 'questionNumber' | 'partNumber'>,
): string {
  return `問${data.questionNumber}${data.partNumber ? ` (${data.partNumber})` : ''}`;
}

/** 「一次」「二次」 */
export function stageShortLabel(stage: QuestionData['examStage']): string {
  return examStages[stage].label.replace('試験', '');
}

/** 関連問題などで使う「2026 二次 電力・管理 問4」 */
export function questionShortRef(data: QuestionData): string {
  return `${data.year} ${stageShortLabel(data.examStage)} ${subjects[data.subject].label} ${questionNumberLabel(data)}`;
}

/** 問題ページの概要行（例: 小問2問・図2点・公式標準解答あり）。 */
export function questionFactsText(entry: Entry): string {
  const facts = questionFacts(entry);
  return [
    facts.parts > 0 && `小問${facts.parts}問`,
    facts.figures > 0 && `図${facts.figures}点`,
    facts.hasAnswer && `${answerName(entry.data)}あり`,
    facts.hasExplanation && '独自解説あり',
  ]
    .filter(Boolean)
    .join('・');
}

export interface ExamSiblings<T extends Entry> {
  /** 同じ年度・同じ試験（一次／二次）の問題を科目ごとに並べたもの */
  groups: { subject: QuestionData['subject']; questions: T[] }[];
  previous?: T;
  next?: T;
}

/**
 * 同じ年度・同じ試験の問題を、一覧と同じ順（科目→問番号）で並べ、前後の問題を返す。
 * 渡す問題は表示対象（getVisibleQuestions）に限ること。
 */
export function examSiblings<T extends Entry>(
  current: T,
  entries: T[],
): ExamSiblings<T> {
  const siblings = sortQuestions(
    entries.filter(
      (entry) =>
        entry.data.year === current.data.year &&
        entry.data.examStage === current.data.examStage &&
        entry.data.sample === current.data.sample,
    ),
  );
  const index = siblings.findIndex((entry) => entry.id === current.id);
  const groups: ExamSiblings<T>['groups'] = [];
  for (const entry of siblings) {
    const last = groups.at(-1);
    if (last?.subject === entry.data.subject) last.questions.push(entry);
    else groups.push({ subject: entry.data.subject, questions: [entry] });
  }
  return {
    groups,
    previous: index > 0 ? siblings[index - 1] : undefined,
    next: index >= 0 ? siblings[index + 1] : undefined,
  };
}

export { normalizeSearchText } from './search-text';
