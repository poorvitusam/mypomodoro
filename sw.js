// MyPomodoro Service Worker (Chrome Extension MV3)
// Handles background alarms and notifications.

chrome.runtime.onInstalled.addListener(() => {
  console.log('MyPomodoro installed.');
});

// Listen for alarm events triggered by the popup
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'pomodoro-break-complete') {
    chrome.notifications.create('break-done', {
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'MyPomodoro',
      message: 'Break complete! Time to focus again. 🍵',
      priority: 2,
    });
  }
});
