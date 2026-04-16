let currentMode = 'meeting';
let lastBriefing = null;
let apiKey = '';

const MASTER_PROMPT = `You are an elite meeting strategist. Analyze the provided context and generate a JSON response with these exact fields:

{
  "who": "Who is the person/company? (1-2 sentences)",
  "intent": "Why this meeting exists",
  "priorities": ["Priority 1", "Priority 2", "Priority 3"],
  "risks": ["Risk 1", "Risk 2"],
  "opportunities": ["Opportunity 1", "Opportunity 2"],
  "likelyQuestions": ["Question 1", "Question 2", "Question 3", "Question 4", "Question 5"],
  "strategy": "Your positioning, tone, and key talking points",
  "opener": "A natural, human opening line to start the conversation",
  "doNotSay": ["Thing to avoid 1", "Thing to avoid 2"]
}

MODE: {mode}

RULES:
- Be concise, tactical, and specific
- Avoid generic advice
- If insufficient info, infer intelligently from the context
- The "opener" should be natural, not robotic
- Output ONLY valid JSON, no markdown, no explanation`;

document.addEventListener('DOMContentLoaded', () => {
  initializeModeSelector();
  initializeGenerateButton();
  initializeQuickActions();
  initializeApiKey();
});

function initializeApiKey() {
  const apiKeyInput = document.getElementById('apiKeyInput');
  const saveKeyBtn = document.getElementById('saveKeyBtn');
  
  chrome.storage.local.get(['geminiApiKey'], (result) => {
    if (result.geminiApiKey) {
      apiKey = result.geminiApiKey;
      apiKeyInput.value = result.geminiApiKey;
    }
  });
  
  saveKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
      apiKey = key;
      chrome.storage.local.set({ geminiApiKey: key }, () => {
        setStatus('', 'API Key saved');
      });
    }
  });
}

function initializeModeSelector() {
  const modeBtns = document.querySelectorAll('.mode-btn');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
    });
  });
}

function initializeGenerateButton() {
  const generateBtn = document.getElementById('generateBtn');
  generateBtn.addEventListener('click', generateBrief);
}

function initializeQuickActions() {
  const quickBtns = document.querySelectorAll('.quick-btn');
  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      if (action === 'simple' && lastBriefing) {
        applyStyle('simple');
      } else if (action === 'aggressive' && lastBriefing) {
        applyStyle('aggressive');
      }
    });
  });
}

function setStatus(state, text) {
  const statusBar = document.getElementById('statusBar');
  const statusText = statusBar.querySelector('.status-text');
  statusBar.className = `status-bar ${state}`;
  statusText.textContent = text;
}

async function generateBrief() {
  const generateBtn = document.getElementById('generateBtn');
  generateBtn.disabled = true;
  setStatus('loading', 'Analyzing page context...');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: scrapePageContent
    });

    const pageContent = results[0]?.result || '';
    
    if (!pageContent || pageContent.length < 50) {
      setStatus('error', 'Not enough content to analyze');
      generateBtn.disabled = false;
      return;
    }

    if (!apiKey) {
      setStatus('error', 'Please enter API key first');
      generateBtn.disabled = false;
      return;
    }

    setStatus('loading', 'Generating AI brief...');

    const prompt = MASTER_PROMPT.replace('{mode}', currentMode) + `\n\nCONTEXT:\n${pageContent.substring(0, 8000)}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            topP: 0.95,
            topK: 40,
            maxOutputTokens: 2048
          }
        })
      }
    );

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.message || 'API request failed');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    let cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);
    
    lastBriefing = parsed;
    renderBriefing(parsed);
    setStatus('', 'Brief generated');
  } catch (error) {
    console.error('Error:', error);
    setStatus('error', error.message || 'Failed to generate brief');
  }

  generateBtn.disabled = false;
}

function scrapePageContent() {
  const elements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, td, th, span, a');
  let content = [];
  
  elements.forEach(el => {
    const text = el.innerText?.trim();
    if (text && text.length > 10 && text.length < 500) {
      content.push(text);
    }
  });

  const title = document.title || '';
  const url = window.location.href || '';
  
  return `Page: ${title}\nURL: ${url}\n\nContent:\n${content.slice(0, 100).join('\n')}`;
}

function renderBriefing(data) {
  document.getElementById('whoContent').textContent = data.who || '-';
  document.getElementById('intentContent').textContent = data.intent || '-';
  
  renderList('prioritiesContent', data.priorities);
  renderList('risksContent', data.risks);
  renderList('opportunitiesContent', data.opportunities);
  renderList('questionsContent', data.likelyQuestions);
  renderList('avoidContent', data.doNotSay);
  
  document.getElementById('strategyContent').textContent = data.strategy || '-';
  document.getElementById('openerContent').textContent = data.opener || '-';
}

function renderList(elementId, items) {
  const element = document.getElementById(elementId);
  if (!items || !Array.isArray(items) || items.length === 0) {
    element.innerHTML = '<li>-</li>';
    return;
  }
  element.innerHTML = items.map(item => `<li>${item}</li>`).join('');
}

function applyStyle(style) {
  if (!lastBriefing) return;
  
  if (style === 'simple') {
    const simplified = {
      ...lastBriefing,
      strategy: lastBriefing.strategy ? lastBriefing.strategy.split('.')[0] + '.' : '-',
      likelyQuestions: lastBriefing.likelyQuestions?.slice(0, 3) || []
    };
    renderBriefing(simplified);
    setStatus('', 'Simplified view');
  } else if (style === 'aggressive') {
    const aggressive = {
      ...lastBriefing,
      strategy: 'Be direct, confident, and push for commitment. Challenge their assumptions.',
      likelyQuestions: lastBriefing.likelyQuestions?.slice(0, 2) || []
    };
    renderBriefing(aggressive);
    setStatus('', 'Aggressive view');
  }
}
