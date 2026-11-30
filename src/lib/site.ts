export const siteName = '電験二種 過去問・解説';
/** 運営者・記事の著者。/about/#operator で紹介している。 */
export const siteAuthor = { name: 'るーと', path: '/about/#operator' } as const;
export const defaultDescription =
  '電験二種（一次試験・二次試験）の過去問と公式解答を、ChatGPT・Claudeでそのまま解説させられる形で掲載。数式はLaTeXで収録。非公式サイトです。';

export function siteOrigin(value = 'https://example.com'): string {
  const url = new URL(value);
  if (
    url.protocol !== 'https:' ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      'PUBLIC_SITE_URLはパス・クエリ・認証情報を含まないHTTPSオリジンにしてください',
    );
  }
  return url.origin;
}
