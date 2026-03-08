# MyPomodoro 🍵

A beautiful Pomodoro focus timer with animated drink themes and jazz background music. Available as a standalone web app and a Chrome Extension.

## Features

- **3 Timer Presets** — 20/10 min, 45/10 min, 60/15 min (work / break)
- **Animated Drink Themes** — Watch your drink empty during work and refill during break:
  - 🍵 **Matcha** — A Japanese matcha bowl with green liquid and foam
  - 🫖 **Tea** — A classic amber tea cup with handle and saucer
  - 🍹 **Piña Colada** — A tropical hurricane glass with straw and mini umbrella
- **Jazz Background Music** — Upbeat jazz chords during work, relaxed jazz during break (Web Audio API)
- **Sound Alert** — A pleasant bell chime signals when break time is complete
- **Session Counter** — Track how many Pomodoro sessions you've completed
- **Browser Notifications** — Desktop notification when break ends

## Screenshots

| Matcha (full) | Tea (full) | Piña Colada (full) | Mid-session drain |
|---|---|---|---|
| ![Matcha](https://github.com/user-attachments/assets/8f903c47-7e5c-4ad7-9f58-964aa2f399ed) | ![Tea](https://github.com/user-attachments/assets/51ffedb3-2e6a-4988-8d46-1fa18695875f) | ![Piña Colada](https://github.com/user-attachments/assets/f420eb0e-acad-4e1b-b00b-d938c9d181b7) | ![Work half](https://github.com/user-attachments/assets/10d5d7ac-5ecf-4766-a555-e5d2274c8606) |

## How It Works

1. **Select a drink theme** (Matcha, Tea, or Piña Colada)
2. **Select a timer preset** (20/10, 45/10, or 60/15)
3. **Click Start** — the drink begins draining minute by minute during the work session
4. At the **end of work**, break music starts and the glass begins refilling
5. When the **break ends**, a chime plays and a notification fires — time to focus again!

## Running Locally

Open `index.html` directly in a browser, or serve it via any static file server:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Chrome Extension

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** → select this directory
4. Click the extension icon to open the popup timer

## File Structure

```
index.html        Main web app
popup.html        Chrome Extension popup
manifest.json     Chrome Extension Manifest v3
sw.js             Service worker (background alarms)
css/style.css     Styles + SVG animation transitions
js/app.js         Timer logic, state machine, SVG animation
js/audio.js       Web Audio API — jazz chords & alert chime
icons/            Extension icons (16, 48, 128 px)
```
