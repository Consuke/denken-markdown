import { extractSections } from './markdown-export';

/**
 * 検索エンジンに登録する問題ページの条件。
 *
 * 問題文と公式解答の転記だけのページは、他のソースの複製と見なされやすい
 * （AdSense「有用性の低いコンテンツ」）。そのため、本番では `## 独自解説`
 * がある問題だけをindexし、それ以外は `noindex, follow`・サイトマップ対象外・
 * 広告なしにする。ページ自体は公開したままにする。
 */
export function hasOriginalExplanation(body: string): boolean {
  return Boolean(extractSections(body).explanation);
}

export function questionRoute(id: string): string {
  return `/questions/${id}/`;
}
