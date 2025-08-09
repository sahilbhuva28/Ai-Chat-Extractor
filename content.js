// This script runs on the webpage and extracts chat data
function extractChatData() {
  const chatData = [];
  const seenMessages = new Set(); // Track unique messages
  
  // Specific selectors for ChatGPT
  const selectors = {
    chatgpt: {
      container: '[data-testid^="conversation-turn-"]',
      user: '[data-message-author-role="user"]',
      assistant: '[data-message-author-role="assistant"]'
    },
    // Generic fallback selectors
    generic: {
      messages: [
        '.message-wrapper',
        '.chat-message',
        '[class*="message"]',
        'div[class*="conversation"]'
      ]
    }
  };

  // Try ChatGPT specific selectors first
  let messages = document.querySelectorAll(selectors.chatgpt.container);
  
  if (messages.length > 0) {
    // ChatGPT specific extraction
    messages.forEach((turn) => {
      // Get user message
      const userMsg = turn.querySelector(selectors.chatgpt.user);
      if (userMsg) {
        const userText = userMsg.textContent.trim();
        const userKey = `user:${userText}`;
        
        if (userText && !seenMessages.has(userKey)) {
          seenMessages.add(userKey);
          chatData.push({
            role: 'user',
            content: userText,
            timestamp: new Date().toISOString()
          });
        }
      }
      
      // Get assistant message
      const assistantMsg = turn.querySelector(selectors.chatgpt.assistant);
      if (assistantMsg) {
        const assistantText = assistantMsg.textContent.trim();
        const assistantKey = `assistant:${assistantText}`;
        
        if (assistantText && !seenMessages.has(assistantKey)) {
          seenMessages.add(assistantKey);
          chatData.push({
            role: 'assistant',
            content: assistantText,
            timestamp: new Date().toISOString()
          });
        }
      }
    });
  } else {
    // Fallback to generic extraction
    for (const selector of selectors.generic.messages) {
      messages = document.querySelectorAll(selector);
      if (messages.length > 0) break;
    }
    
    messages.forEach((message, index) => {
      const text = message.textContent.trim();
      const messageKey = `${index % 2 === 0 ? 'user' : 'assistant'}:${text}`;
      
      if (text && text.length > 10 && !seenMessages.has(messageKey)) {
        seenMessages.add(messageKey);
        chatData.push({
          role: index % 2 === 0 ? 'user' : 'assistant',
          content: text,
          timestamp: new Date().toISOString()
        });
      }
    });
  }

  // Remove any remaining duplicates based on content similarity
  const uniqueMessages = [];
  const contentSet = new Set();
  
  chatData.forEach(msg => {
    // Create a normalized version for comparison (remove extra spaces, lowercase)
    const normalizedContent = msg.content.toLowerCase().replace(/\s+/g, ' ').trim();
    
    if (!contentSet.has(normalizedContent)) {
      contentSet.add(normalizedContent);
      uniqueMessages.push(msg);
    }
  });

  return {
    url: window.location.href,
    title: document.title,
    extractedAt: new Date().toISOString(),
    messages: uniqueMessages
  };
}

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractChat') {
    const data = extractChatData();
    sendResponse(data);
  }
  return true;
});