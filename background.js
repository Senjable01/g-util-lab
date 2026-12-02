chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: 'copyLinkText',
      title: 'リンクテキストをコピー',
      contexts: ['link']
    });
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== 'copyLinkText' || !tab?.id) {
    return;
  }
  chrome.tabs.sendMessage(tab.id, { action: 'copyLinkText' }, { frameId: info.frameId })
    .catch((e) => console.error('コピー依頼に失敗:', e));
});
