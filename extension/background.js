chrome.runtime.onInstalled.addListener(() => {
  console.log('PreptoMeet extension installed');
});

chrome.action.onClicked.addListener(async (tab) => {
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body.innerText
    });
    console.log('Page content extracted:', results[0]?.result?.substring(0, 100));
  } catch (error) {
    console.error('Error:', error);
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'fetchFromAPI') {
    fetch(request.url, request.options)
      .then(res => res.json())
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }
});