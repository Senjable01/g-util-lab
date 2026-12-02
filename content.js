let lastLinkText = '';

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

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'copyLinkText' && lastLinkText) {
    copy(lastLinkText);
  }
});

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

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    textArea.remove();
  }
}
