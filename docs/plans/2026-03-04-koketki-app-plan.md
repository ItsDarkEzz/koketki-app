# KOKETKI App Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a modern React/Vite SPA for the KOKETKI Telegram community based on the provided design.

**Architecture:** A modular React application with CSS Modules for scoped styling, featuring a landing page with a hero section, admin grid, member list, activity chart, and a searchable message feed.

**Tech Stack:** React 18, Vite, CSS Modules, Chart.js, react-chartjs-2.

---

### Task 1: Scaffold Vite Project

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, etc. (via Vite scaffold)

**Step 1: Create project and install dependencies**
Run:
```bash
npm create vite@latest . -- --template react
npm install
npm install chart.js react-chartjs-2
```

**Step 2: Start dev server to verify**
Run: `npm run dev &`
Expected: Server starts on port 5173 (or similar). Wait 5 seconds, then stop it.

**Step 3: Commit**
```bash
git add .
git commit -m "chore: scaffold vite react project with chart.js"
```

---

### Task 2: Setup Global Styles & Layout Wrapper

**Files:**
- Modify: `src/index.css`
- Modify: `src/App.jsx`
- Create: `src/components/Layout.jsx`
- Create: `src/components/Layout.module.css`

**Step 1: Write Global Styles**
Update `src/index.css` with CSS variables and base resets from the design.
```css
:root {
  --bg-void: #050008;
  --bg-deep: #12001f;
  --accent-primary: #D24CFF;
  --accent-secondary: #8E00D4;
  --accent-glow: #B026FF;
  --text-main: #FFFFFF;
  --text-muted: rgba(255, 255, 255, 0.6);
  --glass-surface: rgba(20, 0, 30, 0.4);
  --glass-border: rgba(210, 76, 255, 0.3);
  --radius-pill: 9999px;
  --radius-card: 24px;
  --radius-bubble: 18px;
  --font-display: 'Montserrat', sans-serif;
  --font-body: 'Inter', sans-serif;
}
* { box-sizing: border-box; margin: 0; padding: 0; outline: none; }
body { background-color: var(--bg-void); color: var(--text-main); font-family: var(--font-body); overflow-x: hidden; position: relative; min-height: 100vh; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; }
```

**Step 2: Create Layout Component**
```jsx
// src/components/Layout.jsx
import styles from './Layout.module.css';
export default function Layout({ children }) {
  return (
    <>
      <div className={styles.bgGrid}></div>
      <div className={styles.container}>{children}</div>
    </>
  );
}
```
```css
/* src/components/Layout.module.css */
.bgGrid { position: absolute; top: 0; left: 0; width: 100%; height: 60vh; background-image: radial-gradient(circle at 50% 0%, rgba(142, 0, 212, 0.15) 0%, transparent 70%), linear-gradient(0deg, var(--bg-void) 0%, transparent 100%), radial-gradient(var(--accent-secondary) 1px, transparent 1px); background-size: 100% 100%, 100% 100%, 20px 20px; opacity: 0.6; z-index: 0; pointer-events: none; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 2; }
```

**Step 3: Update App.jsx**
```jsx
// src/App.jsx
import Layout from './components/Layout';
function App() { return <Layout><div style={{paddingTop: "100px"}}>App is running</div></Layout>; }
export default App;
```

**Step 4: Commit**
```bash
git add src/index.css src/App.jsx src/components/
git commit -m "feat: add global styles and layout wrapper"
```

---

### Task 3: Extract Mock Data

**Files:**
- Create: `src/data/mockData.js`

**Step 1: Write mock data**
```javascript
// src/data/mockData.js
export const members = [
  { id: 1, name: "Anastasia_Lux", status: "Online 💅", karma: 15400 },
  { id: 2, name: "Glam_Girl_99", status: "Recording audio...", karma: 12350 },
  { id: 3, name: "Masha_Vibe", status: "Last seen recently", karma: 9800 },
  { id: 4, name: "Kristina_Diamond", status: "Online", karma: 8750 },
  { id: 5, name: "Olya_Star", status: "Online", karma: 7200 }
];

export const messages = [
  { id: 1, user: "Tanya", text: "Девочки, кто сегодня идет на бранч? 🥂", time: "10:45" },
  { id: 2, user: "Irina", text: "Новая коллекция просто огонь! 🔥", time: "10:48" },
  { id: 3, user: "Elena", text: "Скиньте ссылку на тот магазин, плиз 🙏", time: "11:02" },
  { id: 4, user: "Katya", text: "Всем чудесного дня и настроения! ✨", time: "11:15" },
  { id: 5, user: "Dasha", text: "Как вам мой новый маникюр? 💅", time: "11:30" },
  { id: 6, user: "Polina", text: "Сегодня вечером стрим? 🎤", time: "12:05" }
];
```

**Step 2: Commit**
```bash
git add src/data/mockData.js
git commit -m "chore: extract static mock data"
```

---

### Task 4: Implement Header Component

**Files:**
- Create: `src/components/Header.jsx`
- Create: `src/components/Header.module.css`

**Step 1: Write Header Implementation**
Needs scroll listener to add `scrolled` class.
```jsx
// src/components/Header.jsx
import { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContent}>
        <div className={styles.logo}>KOKETKI<span>.</span></div>
        <a href="#" className={styles.btnJoinSmall}>Join Chat</a>
      </div>
    </header>
  );
}
```

**Step 2: Add styles**
Implementation of Header styles from the design. Add to App.jsx.

**Step 3: Commit**
```bash
git add src/components/Header.* src/App.jsx
git commit -m "feat: implement sticky header with scroll effect"
```

---

### Task 5: Implement Particles Background

**Files:**
- Create: `src/components/ParticlesBackground.jsx`

**Step 1: Implement Canvas Logic**
Wrap the original JS canvas logic in a `useEffect` using `useRef`.
Render canvas outside `<Layout>` in `App.jsx`.

**Step 2: Commit**
```bash
git add src/components/ParticlesBackground.jsx src/App.jsx
git commit -m "feat: add interactive canvas particles background"
```

---

### Task 6: Implement Hero & Admins Sections

**Files:**
- Create: `src/components/Hero.jsx`, `src/components/Hero.module.css`
- Create: `src/components/Admins.jsx`, `src/components/Admins.module.css`

**Step 1: Create components**
Implement visual layout for Hero and the Admins grid.

**Step 2: Render in App.jsx**

**Step 3: Commit**
```bash
git add src/components/Hero.* src/components/Admins.* src/App.jsx
git commit -m "feat: implement hero and admin sections"
```

---

### Task 7: Implement Members & Feed Sections

**Files:**
- Create: `src/components/Members.jsx`, `src/components/Members.module.css`
- Create: `src/components/Feed.jsx`, `src/components/Feed.module.css`

**Step 1: Create Members List**
Map over `members` from `mockData.js`.

**Step 2: Create Feed with Search**
Use `useState` for search term, filter `messages` array based on input.

**Step 3: Commit**
```bash
git add src/components/Members.* src/components/Feed.* src/App.jsx
git commit -m "feat: implement members list and searchable message feed"
```

---

### Task 8: Implement Activity Chart & Footer

**Files:**
- Create: `src/components/Activity.jsx`, `src/components/Activity.module.css`
- Create: `src/components/Footer.jsx`, `src/components/Footer.module.css`

**Step 1: Setup react-chartjs-2**
Implement line chart matching original design.

**Step 2: Add Footer**
Simple static footer.

**Step 3: Finish layout in App.jsx**

**Step 4: Commit**
```bash
git add src/components/Activity.* src/components/Footer.* src/App.jsx
git commit -m "feat: implement activity chart and footer"
```

---

### Task 9: Final Review & Dev Server

**Step 1: Run dev server**
Run `npm run dev`, verify visual fidelity in browser.

**Step 2: Address any CSS module bleeding or bugs**
