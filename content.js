let lastLinkText = '';

function getLinkText(link) {
  const text = (link.textContent || '').replace(/\s+/g, ' ').trim();
  if (text) {
    return text;
  }
  return (
    link.getAttribute('aria-label')
    || link.querySelector('img[alt]')?.alt
    || link.title
    || ''
  ).trim();
}

document.addEventListener(
  'contextmenu',
  (event) => {
    const link = event.composedPath().find(
      (el) => el instanceof Element && el.closest?.('a') === el
    );
    lastLinkText = link ? getLinkText(link) : '';
  },
  true
);

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'copyLinkText' && lastLinkText) {
    copy(lastLinkText);
  }
});
