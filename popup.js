document.addEventListener('DOMContentLoaded', function() {
  const replaceButton = document.getElementById('replaceButton');
  const clearButton = document.getElementById('clearButton');
  const originalText = document.getElementById('originalText');
  const replacementText = document.getElementById('replacementText');

  // Load saved replacements
  chrome.storage.sync.get(['original', 'replacement'], function(data) {
    if (data.original) originalText.value = data.original;
    if (data.replacement) replacementText.value = data.replacement;
  });

  // Save and apply replacements
  replaceButton.addEventListener('click', function() {
    const original = originalText.value.trim();
    const replacement = replacementText.value.trim();

    if (original && replacement) {
      chrome.storage.sync.set({ original, replacement }, function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
          chrome.tabs.sendMessage(tabs[0].id, {
            action: "replace",
            original,
            replacement
          });
        });
      });
    }
  });

  // Clear replacements
  clearButton.addEventListener('click', function() {
    chrome.storage.sync.remove(['original', 'replacement'], function() {
      originalText.value = '';
      replacementText.value = '';
      chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        chrome.tabs.sendMessage(tabs[0].id, { action: "clear" });
      });
    });
  });
});