chrome.runtime.onMessage.addListener((msg) => {
  window.postMessage({ isTradify: true, value: msg }, "http://localhost:3000");
});
