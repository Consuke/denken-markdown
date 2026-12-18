/** JSONペイロードは元Markdown ASTから生成。 */
export function installCopyControls(): void {
  const live = document.querySelector<HTMLElement>('#copy-status');
  const payloadNode = document.querySelector('#copy-sources');
  const payload: Record<string, string> = payloadNode
    ? JSON.parse(payloadNode.textContent ?? '{}')
    : {};
  const buttons =
    document.querySelectorAll<HTMLButtonElement>('[data-copy-key]');
  let attempt = 0;
  for (const button of buttons) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const current = ++attempt;
      const value = payload[button.dataset.copyKey ?? ''];
      if (live) live.textContent = '';
      button.disabled = true;
      let message: string;
      try {
        if (value === undefined || !navigator.clipboard?.writeText)
          throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(value);
        message = 'コピーしました';
      } catch {
        message = 'コピーできませんでした';
      } finally {
        button.disabled = false;
      }
      if (current === attempt && live) live.textContent = message;
      // ボタン内の表示（例:「コピー」→「✓ コピーしました」）も一時的に切り替える。
      const state = button.querySelector<HTMLElement>('[data-copy-state]');
      if (state) {
        state.dataset.idle ??= state.textContent ?? '';
        state.textContent =
          message === 'コピーしました' ? '✓ コピーしました' : '失敗しました';
        button.dataset.copied = String(message === 'コピーしました');
        window.clearTimeout(Number(state.dataset.timer));
        state.dataset.timer = String(
          window.setTimeout(() => {
            state.textContent = state.dataset.idle ?? '';
            delete button.dataset.copied;
          }, 2000),
        );
      }
    });
  }
}
