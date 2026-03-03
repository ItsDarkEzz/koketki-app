# KOKETKI Telegram Community App Design

## Overview
This document outlines the design for the KOKETKI Glamorous Telegram Community landing page. The application will be a modern, modular React Single Page Application (SPA) built using Vite.

## Architecture & Technology Stack
*   **Framework:** React 18+
*   **Build Tool:** Vite
*   **Styling:** CSS Modules for component-scoped styling, with global variables for theme consistency.
*   **Data Visualization:** `chart.js` with `react-chartjs-2` for the activity chart.
*   **Animations/Effects:** Canvas API for background particles (encapsulated in a React component).
*   **Icons/Fonts:** Google Fonts (Montserrat, Inter), HTML entity symbols/emojis.

## Component Structure

The application will be divided into reusable, focused components:

*   **`App.jsx`**: The main entry point.
*   **`Layout.jsx`**: A wrapper component providing the common layout structure (container, background grid overlay).
*   **`ParticlesBackground.jsx`**: A component managing the canvas element and particle animation logic using `useEffect`.
*   **`Header.jsx`**: Fixed navigation bar with scroll detection (adding a glassmorphism effect on scroll).
*   **`Hero.jsx`**: The main landing section with the primary call-to-action.
*   **`Admins.jsx`**: A grid displaying the community administrators (cards).
*   **`Members.jsx`**: A list displaying the top active community members with their karma scores.
*   **`Activity.jsx`**: A section containing the line chart showing messages per hour.
*   **`Feed.jsx`**: A section displaying recent chat messages with a real-time text filter/search functionality.
*   **`Footer.jsx`**: The bottom section with social links and copyright info.

## Data Flow & State Management

*   **Mock Data:** All static data (members list, chat messages, chart data points) will be extracted from the original HTML and stored in a separate file `src/data/mockData.js`.
*   **State:**
    *   `Feed.jsx` will use `useState` to manage the search input value and filter the displayed messages.
    *   `Header.jsx` will use `useState` and `useEffect` to track the window scroll position and apply the "scrolled" styling class.
    *   `ParticlesBackground.jsx` will manage canvas dimensions and particle rendering loop using `useRef` and `useEffect`.

## Styling Strategy (CSS Modules)
*   **Global Variables:** Colors (`--bg-void`, `--accent-primary`), border radii, and fonts will be defined in a global CSS file (e.g., `src/styles/global.css` or `index.css`).
*   **Component Styles:** Each component will have its own `.module.css` file (e.g., `Hero.module.css`, `GlassCard.module.css`) containing scoped styles converted from the original HTML `<style>` block.
*   **Glassmorphism:** The `glass-card` styles will be extracted into a reusable CSS module class or a wrapper component.

## Error Handling & Accessibility
*   Semantic HTML tags (`<header>`, `<section>`, `<nav>`, `<footer>`) will be used.
*   Alt text will be provided for avatars.
*   Inputs will have proper placeholder attributes and labels (if applicable).

## Testing
*   Manual testing will be performed after implementation to ensure perfect visual fidelity with the provided design.
