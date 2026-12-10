import { describe, expect, it } from 'vitest';
import {
  hasOriginalExplanation,
  questionRoute,
} from '../../src/lib/question-indexing';

describe('hasOriginalExplanation', () => {
  it('「## 独自解説」がある問題だけをindex対象にする', () => {
    expect(hasOriginalExplanation('## 問題\n\n本文\n\n## 解答\n\n(イ)\n')).toBe(
      false,
    );
    expect(
      hasOriginalExplanation(
        '## 問題\n\n本文\n\n## 解答\n\n(イ)\n\n## 独自解説\n\n### ポイント\n\n考え方\n',
      ),
    ).toBe(true);
  });

  it('H3の「独自解説」や本文中の文字列は数えない', () => {
    expect(
      hasOriginalExplanation(
        '## 問題\n\n独自解説は後日。\n\n### 独自解説\n\nメモ\n',
      ),
    ).toBe(false);
  });
});

describe('questionRoute', () => {
  it('末尾スラッシュ付きのパスを返す', () => {
    expect(questionRoute('2024-primary-law-q04')).toBe(
      '/questions/2024-primary-law-q04/',
    );
  });
});
