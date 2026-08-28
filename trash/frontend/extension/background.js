chrome.webRequest.onHeadersReceived.addListener(
  ({ responseHeaders }) => {
    chrome.tabs.query({ url: "http://localhost:3000/my/*" }, (tabs) => {
      for (const tab of tabs) {
        chrome.tabs.sendMessage(
          tab.id,
          responseHeaders.find((h) => h.name === "x-mbx-used-weight-1m").value
        );
      }
    });
  },
  {
    urls: ["https://fapi.binance.com/*"],
    types: ["xmlhttprequest"],
  },
  ["responseHeaders"]
);
