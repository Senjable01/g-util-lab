chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {

    // 親メニュー
    chrome.contextMenus.create({
      id: 'gUtilLab',
      title: 'G Util Lab ...',
      contexts: ['link']
    });

    chrome.contextMenus.create({
      id: 'copyLinkText',
      parentId: "gUtilLab",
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
