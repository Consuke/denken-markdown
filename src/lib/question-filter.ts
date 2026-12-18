import { normalizeSearchText } from './search-text';

/**
 * 問題一覧の絞り込み（キーワード・試験・科目・年度・分野・図あり・独自解説あり）。
 * JavaScriptが無効なときはフォームを出さず、全件を表示する。
 * 条件はURLのクエリ（?q=変圧器&stage=secondary&subject=power-management&year=2016
 * &topic=transformers&figure=1&explained=1）と同期する。ヘッダーの検索欄は ?q= で来る。
 */
export function installQuestionFilter(): void {
  const form = document.querySelector<HTMLFormElement>('.question-filter');
  if (!form || form.dataset.ready) return;
  form.dataset.ready = 'true';
  const keyword = form.querySelector<HTMLInputElement>('input[name="q"]');
  const selects = [...form.querySelectorAll<HTMLSelectElement>('select[name]')];
  const checks = [
    ...form.querySelectorAll<HTMLInputElement>('input[type="checkbox"][name]'),
  ];
  const stageButtons = [
    ...form.querySelectorAll<HTMLButtonElement>('[data-filter-stage]'),
  ];
  const subjectButtons = [
    ...form.querySelectorAll<HTMLButtonElement>('[data-filter-subject]'),
  ];
  const entries = [
    ...document.querySelectorAll<HTMLElement>('.question-entry[data-year]'),
  ];
  const groups = [
    ...document.querySelectorAll<HTMLElement>('[data-question-group]'),
  ];
  const status = form.querySelector<HTMLElement>('.filter-status');
  const count = document.querySelector<HTMLElement>('[data-filter-count]');
  const reset = form.querySelector<HTMLButtonElement>('.filter-reset');
  const empty = document.querySelector<HTMLElement>('.filter-empty');
  const jumpLinks = [
    ...document.querySelectorAll<HTMLAnchorElement>('.group-jump a[href^="#"]'),
  ];

  let stage = '';
  let subject = '';

  const params = new URLSearchParams(window.location.search);
  if (keyword) keyword.value = params.get('q') ?? '';
  for (const select of selects) {
    const value = params.get(select.name);
    if (value && [...select.options].some((option) => option.value === value))
      select.value = value;
  }
  for (const check of checks) check.checked = params.get(check.name) === '1';
  const stageParam = params.get('stage') ?? '';
  if (stageButtons.some((button) => button.dataset.filterStage === stageParam))
    stage = stageParam;
  const subjectParam = params.get('subject') ?? '';
  const subjectButton = subjectButtons.find(
    (button) => button.dataset.filterSubject === subjectParam,
  );
  if (subjectButton) subject = subjectParam;

  const terms = () =>
    (keyword?.value ?? '')
      .split(/[\s\u3000]+/)
      .map(normalizeSearchText)
      .filter(Boolean);

  const isActive = () =>
    terms().length > 0 ||
    Boolean(stage || subject) ||
    selects.some((select) => select.value) ||
    checks.some((check) => check.checked);

  const apply = (updateUrl: boolean) => {
    // 試験を選んだら、その試験の科目だけを選べるようにする。
    for (const button of subjectButtons)
      button.hidden = Boolean(stage) && button.dataset.stage !== stage;
    if (
      subject &&
      stage &&
      subjectButtons.find((button) => button.dataset.filterSubject === subject)
        ?.dataset.stage !== stage
    )
      subject = '';
    for (const button of stageButtons)
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.filterStage === stage),
      );
    for (const button of subjectButtons)
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.filterSubject === subject),
      );

    const words = terms();
    let shown = 0;
    for (const entry of entries) {
      const data = entry.dataset;
      const match =
        (!stage || data.stage === stage) &&
        (!subject || data.subject === subject) &&
        selects.every((select) => {
          if (!select.value) return true;
          if (select.name === 'topic')
            return (data.topics ?? '').split(' ').includes(select.value);
          return data[select.name] === select.value;
        }) &&
        checks.every(
          (check) => !check.checked || data[check.name] === 'true',
        ) &&
        words.every((word) => (data.search ?? '').includes(word));
      entry.hidden = !match;
      if (match) shown += 1;
    }
    for (const group of groups) {
      const visible = group.querySelectorAll(
        '.question-entry:not([hidden])',
      ).length;
      group.hidden = visible === 0;
      const groupCount = group.querySelector<HTMLElement>(
        ':scope > * > .group-count',
      );
      if (groupCount) groupCount.textContent = `${visible}問`;
    }
    for (const link of jumpLinks) {
      const target = document.getElementById(link.hash.slice(1));
      link.closest('li')!.hidden = Boolean(target?.hidden);
    }
    const active = isActive();
    if (status)
      status.textContent = active
        ? `${shown}問を表示中（全${entries.length}問）`
        : '';
    if (count) count.textContent = `${entries.length}問中 ${shown}問を表示`;
    if (reset) reset.hidden = !active;
    if (empty) empty.hidden = shown > 0;
    if (updateUrl) {
      const url = new URL(window.location.href);
      const set = (name: string, value: string) => {
        if (value) url.searchParams.set(name, value);
        else url.searchParams.delete(name);
      };
      set('q', keyword?.value.trim() ?? '');
      set('stage', stage);
      set('subject', subject);
      for (const select of selects) set(select.name, select.value);
      for (const check of checks) set(check.name, check.checked ? '1' : '');
      window.history.replaceState(window.history.state, '', url);
    }
  };

  form.addEventListener('change', () => apply(true));
  keyword?.addEventListener('input', () => apply(true));
  form.addEventListener('submit', (event) => event.preventDefault());
  for (const button of stageButtons)
    button.addEventListener('click', () => {
      stage = button.dataset.filterStage ?? '';
      apply(true);
    });
  for (const button of subjectButtons)
    button.addEventListener('click', () => {
      const value = button.dataset.filterSubject ?? '';
      subject = subject === value ? '' : value;
      apply(true);
    });
  reset?.addEventListener('click', () => {
    if (keyword) keyword.value = '';
    for (const select of selects) select.value = '';
    for (const check of checks) check.checked = false;
    stage = '';
    subject = '';
    apply(true);
    (keyword ?? selects[0])?.focus();
  });
  form.hidden = false;
  apply(false);
  // ヘッダーの検索アイコン（#question-search）から来たときは入力欄へ。
  if (window.location.hash === '#question-search') keyword?.focus();
}
