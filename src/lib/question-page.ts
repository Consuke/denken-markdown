/**
 * 問題ページの補助機能。どれもJavaScriptが無効なときは何もしない（リンク・本文はそのまま使える）。
 */

/** 「公式解答もAIに渡す」の切り替え。AIボタン（サイドバーとスマホ下部）のURLを差し替える。 */
export function installAiAnswerToggle(): void {
  const toggle = document.querySelector<HTMLInputElement>(
    '[data-ai-answer-toggle]',
  );
  if (!toggle || toggle.dataset.ready) return;
  toggle.dataset.ready = 'true';
  const label = toggle.closest('label');
  if (label) label.hidden = false;
  const links = [
    ...document.querySelectorAll<HTMLAnchorElement>(
      'a[data-ai-id][data-href-question-only]',
    ),
  ];
  const withAnswer = new Map(links.map((link) => [link, link.href]));
  const leads = document.querySelectorAll<HTMLElement>('[data-ai-lead]');
  const apply = () => {
    for (const link of links) {
      const href = toggle.checked
        ? withAnswer.get(link)
        : link.dataset.hrefQuestionOnly;
      if (!href) continue;
      link.href = href;
      // スマホ下部のボタンも同じURLにする。
      for (const shortcut of document.querySelectorAll<HTMLAnchorElement>(
        `a[data-ai-shortcut="${link.dataset.aiId}"]`,
      ))
        shortcut.href = href;
    }
    for (const lead of leads)
      lead.hidden = (lead.dataset.aiLead === 'with-answer') !== toggle.checked;
  };
  toggle.addEventListener('change', apply);
  apply();
}

/** スマホ下部の「コピー」ボタンで、コピーの選択肢をシートとして開閉する。 */
export function installCopySheet(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-copy-sheet]');
  const panel = document.querySelector<HTMLElement>('#copy-panel');
  if (!button || !panel || button.dataset.ready) return;
  button.dataset.ready = 'true';
  button.hidden = false;
  const label = button.querySelector<HTMLElement>('[data-copy-sheet-label]');
  const setOpen = (open: boolean) => {
    document.body.classList.toggle('copy-sheet-open', open);
    button.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? '閉じる' : 'コピー';
  };
  button.addEventListener('click', () =>
    setOpen(!document.body.classList.contains('copy-sheet-open')),
  );
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  // シートの外（本文）を触ったら閉じる。
  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (
      document.body.classList.contains('copy-sheet-open') &&
      !panel.contains(target) &&
      !button.contains(target)
    )
      setOpen(false);
  });
}

/** 図をタップ・クリックすると、原寸の画像を新しいタブで開けるようにする。 */
export function installFigureZoom(): void {
  for (const image of document.querySelectorAll<HTMLImageElement>(
    '.question-body .prose img, .answer-body .prose img',
  )) {
    if (image.closest('a')) continue;
    const link = document.createElement('a');
    link.href = image.currentSrc || image.src;
    link.target = '_blank';
    link.rel = 'noopener';
    link.className = 'figure-zoom';
    link.setAttribute('aria-label', `${image.alt || '図'}を拡大して開く`);
    image.replaceWith(link);
    link.append(image);
  }
}
