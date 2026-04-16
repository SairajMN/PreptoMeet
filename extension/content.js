chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageContent') {
    const content = scrapePageContent();
    sendResponse({ content });
  }
  return true;
});

function scrapePageContent() {
  const selectors = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'p', 'li', 'td', 'th', 'span', 'a',
    'article', 'section', 'div[class*="content"]',
    'div[class*="description"]', 'div[class*="about"]',
    'meta[name="description"]', 'meta[name="keywords"]'
  ];
  
  let content = [];
  const seen = new Set();
  
  selectors.forEach(selector => {
    try {
      document.querySelectorAll(selector).forEach(el => {
        const text = el.innerText?.trim();
        if (text && text.length > 15 && text.length < 800 && !seen.has(text)) {
          seen.add(text);
          content.push(text);
        }
      });
    } catch (e) {}
  });
  
  const metaDesc = document.querySelector('meta[name="description"]');
  const metaKeywords = document.querySelector('meta[name="keywords"]');
  
  let metaContent = '';
  if (metaDesc) metaContent += `Description: ${metaDesc.content}\n`;
  if (metaKeywords) metaContent += `Keywords: ${metaKeywords.content}\n`;
  
  return `Page Title: ${document.title}
URL: ${window.location.href}
${metaContent}
Content:
${content.slice(0, 80).join('\n')}`;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSelectedText') {
    const selectedText = window.getSelection().toString().trim();
    sendResponse({ text: selectedText });
  }
  return true;
});