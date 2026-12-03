export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 일부 인앱 브라우저(카카오톡 등)용 대체 방법
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export const toast = (message) =>
  window.dispatchEvent(new CustomEvent('app:toast', { detail: message }));

export async function copyWithToast(text, message = '복사했어요') {
  const ok = await copyText(text);
  toast(ok ? message : '복사하지 못했어요. 길게 눌러 복사해 주세요.');
}
