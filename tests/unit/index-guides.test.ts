import { describe, expect, it } from 'vitest';
import {
  guideSlugs,
  parseGuide,
  questionStatsText,
  renderGuide,
} from '../../src/lib/index-guides';
import { subjectSlugs, topicSlugs } from '../../src/lib/taxonomy';

describe('科目・分野ページの説明文', () => {
  it('すべての科目・分野に説明文があり、未知のファイルはない', () => {
    expect(guideSlugs('subjects')).toEqual([...subjectSlugs].sort());
    expect(guideSlugs('topics')).toEqual([...topicSlugs].sort());
  });

  it('すべての説明文が導入と詳細に分かれ、数式を含めてHTMLにできる', async () => {
    for (const [kind, slugs] of [
      ['subjects', subjectSlugs],
      ['topics', topicSlugs],
    ] as const) {
      for (const slug of slugs) {
        const guide = await renderGuide(kind, slug);
        expect(guide?.lead, `${kind}/${slug}`).toMatch(/^<p>/);
        expect(guide?.rest, `${kind}/${slug}`).toContain('<h3>');
      }
    }
  });

  it('見出しはH3だけで、導入の段落から始める', () => {
    expect(() => parseGuide('## 見出し\n\n本文')).toThrow('H3');
    expect(() => parseGuide('### 見出し\n\n本文')).toThrow('導入');
    const { lead, rest } = parseGuide('導入。\n\n### 詳細\n\n- 項目');
    expect(lead.children).toHaveLength(1);
    expect(rest.children[0]).toMatchObject({ type: 'heading', depth: 3 });
  });

  it('収録問題の内訳を科目順・年度の範囲つきで書く', () => {
    const entry = (year: number, subject: 'theory' | 'power-management') => ({
      data: { year, subject },
    });
    expect(
      questionStatsText([
        entry(2024, 'power-management'),
        entry(2020, 'theory'),
        entry(2024, 'theory'),
      ]),
    ).toBe(
      'このサイトの収録問題では、一次試験 理論で2問、二次試験 電力・管理で1問が該当します（2020〜2024年度のうち2年度で出題）。',
    );
    expect(questionStatsText([entry(2026, 'theory')])).toBe(
      'このサイトの収録問題では、一次試験 理論で1問が該当します（2026年度）。',
    );
    expect(questionStatsText([])).toBe('');
  });
});
