chrome.runtime.onInstalled.addListener(() => {
  // Create all context menu options
  const contexts = ["selection"];

  chrome.contextMenus.create({ id: "search_google", title: "Search with Google", contexts });
  chrome.contextMenus.create({ id: "search_chatgpt", title: "Search with ChatGPT", contexts });
  chrome.contextMenus.create({ id: "search_youtube", title: "Search on YouTube", contexts });
  chrome.contextMenus.create({ id: "translate", title: "Translate text", contexts });
  chrome.contextMenus.create({ id: "copy", title: "Copy text", contexts });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "search_google") {
    chrome.tabs.create({ url: `https://www.google.com/search?q=${encodeURIComponent(info.selectionText)}` });
  }

  if (info.menuItemId === "search_chatgpt") {
    chrome.tabs.create({ url: `https://chat.openai.com/?q=${encodeURIComponent(info.selectionText)}` });
  }

  if (info.menuItemId === "search_youtube") {
    chrome.tabs.create({ url: `https://www.youtube.com/results?search_query=${encodeURIComponent(info.selectionText)}` });
  }

  if (info.menuItemId === "translate") {
    chrome.tabs.create({ url: `https://translate.google.com/?sl=auto&tl=en&text=${encodeURIComponent(info.selectionText)}&op=translate` });
  }

  if (info.menuItemId === "copy") {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (text) => {
        navigator.clipboard.writeText(text);
        alert("Text copied to clipboard:\n\n" + text);
      },
      args: [info.selectionText]
    });
  }
});
