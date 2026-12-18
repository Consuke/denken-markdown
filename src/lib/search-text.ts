/** 一覧の絞り込みで照合する文字列。全角・半角と大文字・小文字、空白の違いを無視する。 */
export function normalizeSearchText(value: string): string {
  return value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
}
