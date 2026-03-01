# KOKETKI Prompt Generation Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a simple HTML file containing the final prompt text so the user can easily copy and paste it into their LLM of choice.

**Architecture:** A static markdown or text file that contains the exact prompt wording designed in the brainstorming phase.

**Tech Stack:** Plain text / Markdown.

---

### Task 1: Create the prompt file

**Files:**
- Create: `prompt.md`

**Step 1: Write the content**

Write the contents of the design doc directly into `prompt.md`.

```bash
cat docs/plans/2026-03-02-koketki-prompt-design.md > prompt.md
```

**Step 2: Verify the file exists and has content**

Run: `cat prompt.md | head -n 5`
Expected: Output showing the title "# Промпт для генерации Landing Page Telegram-чата "KOKETKI""

**Step 3: Commit**

```bash
git add prompt.md
git commit -m "feat: generate the final prompt file"
```