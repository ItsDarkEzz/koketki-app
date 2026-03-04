# Vercel Deployment & GitHub Creation Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Configure the app for Vercel deployment, create a new GitHub repository, and push the code.

**Architecture:** Create a `vercel.json` rewrite rule to support React SPA routing, then use `gh` CLI to create and push to a remote repository.

**Tech Stack:** Vercel config, GitHub CLI (`gh`), Git.

---

### Task 1: Create Vercel Configuration

**Files:**
- Create: `vercel.json`

**Step 1: Write vercel.json**

Create a `vercel.json` file in the root directory to handle SPA routing:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**Step 2: Commit the configuration**

```bash
git add vercel.json
git commit -m "chore: add vercel routing configuration"
```

### Task 2: Create GitHub Repository and Push

**Files:**
- None directly, but interacting with Git and GitHub CLI.

**Step 1: Create the GitHub repository**

Use the GitHub CLI to create a new public repository named `koketki-app` under the user's account and set it as the origin remote.

```bash
gh repo create koketki-app --public --source=. --remote=origin
```

*Note for implementer: If a repository with this name already exists, you may need to append a number or suffix, or just push to it if it's empty.*

**Step 2: Ensure branch is named main**

```bash
git branch -M main
```

**Step 3: Push to GitHub**

```bash
git push -u origin main
```