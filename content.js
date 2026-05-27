// Listen for messages from popup.js
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === "replace") {
    replaceText(request.original, request.replacement);
  } else if (request.action === "clear") {
    clearReplacements();
  }
});

// Replace text on the page
function replaceText(original, replacement) {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );

  let node;
  while (node = walker.nextNode()) {
    if (node.nodeValue.includes(original)) {
      node.nodeValue = node.nodeValue.replace(new RegExp(original, 'g'), replacement);
    }
  }
}

// Clear replacements
function clearReplacements() {
  location.reload();
}