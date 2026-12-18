import { describe, expect, it } from 'vitest';
import { readQuestionSources } from '../../src/lib/content-files';
import {
  examSiblings,
  questionFacts,
  questionFactsText,
  shortTitle,
} from '../../src/lib/question-facts';
import { japaneseEra } from '../../src/lib/question-groups';

const entries = await readQuestionSources();

describe('問題の表示用情報', () => {
  it('タイトルから年度・科目・問番号の前置きを外す', () => {
    expect(
      shortTitle('2023年度 電力・管理 問4 配電線の電圧と分散型電源の連系'),
    ).toBe('配電線の電圧と分散型電源の連系');
    expect(
      shortTitle('2026年度 一次試験 電力 問1 火力発電所からのCO₂排出'),
    ).toBe('火力発電所からのCO₂排出');
    expect(shortTitle('負帰還系の伝達関数と時定数（架空サンプル）')).toBe(
      '負帰還系の伝達関数と時定数（架空サンプル）',
    );
    for (const entry of entries)
      expect(shortTitle(entry.data.title).length).toBeGreaterThan(0);
  });

  it('小問・図・解答の有無を本文から数える', () => {
    const entry = entries.find(
      (item) => item.id === '2023-secondary-power-management-q04',
    )!;
    expect(questionFacts(entry)).toEqual({
      figures: 2,
      parts: 2,
      hasAnswer: true,
      hasExplanation: false,
    });
    expect(questionFactsText(entry)).toBe('小問2問・図2点・公式標準解答あり');
  });

  it('同じ年度・試験の問題を一覧と同じ順に並べ、前後を返す', () => {
    const real = entries.filter((entry) => !entry.data.sample);
    const current = real.find(
      (entry) => entry.id === '2023-secondary-power-management-q04',
    )!;
    const siblings = examSiblings(current, real);
    expect(siblings.previous?.id).toBe('2023-secondary-power-management-q03');
    expect(siblings.next?.id).toBe('2023-secondary-power-management-q05');
    expect(siblings.groups.map((group) => group.subject)).toEqual([
      'power-management',
      'machine-control',
    ]);
    const last = real.find(
      (entry) => entry.id === '2023-secondary-machine-control-q04',
    )!;
    expect(examSiblings(last, real).next).toBeUndefined();
  });

  it('和暦の年度を返す', () => {
    expect(japaneseEra(2023)).toBe('令和5年度');
    expect(japaneseEra(2019)).toBe('令和元年度');
    expect(japaneseEra(2016)).toBe('平成28年度');
  });
});
