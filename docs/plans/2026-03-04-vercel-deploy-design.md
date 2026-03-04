# Vercel Deployment & GitHub Repository Creation Design

## Overview
This design outlines the steps to prepare the Vite/React application for deployment on Vercel and to automatically create and push the code to a new GitHub repository using the GitHub CLI (`gh`).

## Objectives
1. Ensure the application routes correctly on Vercel to avoid "blank screen" or 404 errors.
2. Create a new remote GitHub repository directly from the terminal.
3. Push the local codebase to the new remote repository.

## Components & Changes

### 1. Vercel Configuration (`vercel.json`)
Vite creates Single Page Applications (SPAs). Vercel needs to be instructed to route all incoming traffic (that doesn't match a static file) to `index.html`.

**Implementation:**
Create a `vercel.json` file in the root directory:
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

### 2. GitHub Repository Creation
We will use the GitHub CLI (`gh repo create`) to initialize a new repository.
- **Repository Name:** `koketki-app` (derived from the folder name/context).
- **Visibility:** Public.
- **Source:** Current directory.

### 3. Git Operations
- Commit the new `vercel.json` file.
- Ensure the primary branch is named `main`.
- Push the code to the newly created GitHub repository using `git push -u origin main`.

## Next Steps for the User (Post-Execution)
After these steps are completed automatically, the user will only need to:
1. Log into `vercel.com`.
2. Click "Add New Project".
3. Import the `koketki-app` repository from their GitHub account.
4. Click "Deploy". Vercel will automatically detect Vite and run `npm run build`.