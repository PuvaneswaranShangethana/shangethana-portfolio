# Shangethana AI Portfolio

Career-focused portfolio of Shangethana Puvaneswaran, built from the original React + Vite portfolio. The new cinematic interface uses original profile assets, layered glass panels, CSS 3D perspective/orbits, pointer-reactive motion and accessible reduced-motion alternatives.

## Run locally

Use Node.js 24 (the supplied lockfile currently uses Vite 8).

```bash
npm ci
npm run dev
npm run lint
npm run build
python -m unittest discover -s scripts -v
```

The website displays only the approved project data in `public/data/projects.json`. Project filter and search are client-side. The public UI does not read unapproved or private repositories.

## Deploy to your existing GitHub repository

1. Keep your original repository and `.git` directory. Back up your existing working copy or create a new branch. Copy the contents of this updated source into `shangethana-brand-portfolio` including the hidden `.github` folder. Remove old unused source components if desired; don't overwrite `.git` or commit `node_modules`, `.env` or private files.
2. Verify the portfolio contact email and the four project descriptions before committing. The existing portfolio email is retained as the default. If necessary, set the GitHub repository variable `VITE_CONTACT_EMAIL` to the correct professional email.
3. Commit and push the updated project to `main`. The deploy workflow is included.
4. In the GitHub repository, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**. Run **Publish approved portfolio** from the Actions tab if it didn't run automatically.
5. Wait for **deploy** to succeed. Use the URL displayed in Settings → Pages or the deploy job. The expected project-page URL is `https://puvaneswaranshangethana.github.io/shangethana-brand-portfolio/`, but GitHub must confirm the actual URL.
6. Use the confirmed URL for LinkedIn, GitHub and your CV.

## Configure AI and approval workflow

In the portfolio repository settings:

- **Actions → General → Workflow permissions:** allow GitHub Actions to create pull requests. The workflow uses a repository-scoped GITHUB_TOKEN and never approves or merges its own PR.
- **Secrets and variables → Actions → New repository secret:** create `GEMINI_API_KEY` (your real Google Gemini API key). Do not add it to VITE variables, source files or the website.
- **Variables → New repository variable:** set `GEMINI_MODEL` to a Gemini model ID available to your account, and enter the confirmed public deployment URL in `PORTFOLIO_URL`.
- Consider protecting main against unreviewed changes and restricting write permissions to yourself. The approval rule assumes you control main and never configure auto-merge for portfolio review PRs.

The model is optional: without the two Gemini settings, the system still proposes metadata-based updates and prepares a conventional LinkedIn draft. AI content requires your manual verification. No LLM accesses private repository contents, source code, README contents, API keys or internal documents.

### Daily usage

1. Develop and test your project on GitHub.
2. Keep confidential code in a private repo. Create a separate public showcase when appropriate.
3. When you decide a new public project is ready for a portfolio review, add the repository topic `portfolio-ready`. The GitHub poll runs approximately every six hours (schedules can be delayed). You may run **Detect projects and request portfolio approval** manually.
4. The workflow creates a pull request with proposed `public/data/projects.json` changes. Open **Pull requests → Files changed**. You may edit the proposed content; merge to approve the project update, or close to reject this specific detected revision. The workflow waits for one request at a time so it does not overwrite changes. A new revision can trigger a new request. Initial existing curated projects may prompt a first metadata review.
5. A user-approved merge to main runs the Pages deployment. Until that succeeds the previous website remains the current deployment.
6. After successful deployment of a newly approved revision, the workflow generates a LinkedIn draft artifact from approved public details. Open the completed run, download **linkedin-drafts-review-before-posting**, review the text, and manually post it on LinkedIn.
7. You may also manually run **Prepare LinkedIn draft for an approved project** after confirming the site is live. Enter the exact approved repository name. It rejects unapproved projects.

### Limits and security

- This uses GitHub's authenticated pull request interface as the private-in-control approval mechanism, not a separate web admin dashboard. The repository and PR text are public, so only approved-to-disclose public metadata belongs there. The PR draft is not the deployed portfolio.
- No automated publication to LinkedIn is configured. LinkedIn API posting requires authenticated access and permission; this version deliberately requires your manual final publication.
- The scan considers only owner-owned, public, non-forked, non-archived repositories (excluding the portfolio and profile README). Newly eligible projects require the explicit readiness topic. Existing approved projects may generate further review proposals on changes. If you make a previously approved repo private, remove the project's existing public entry manually and deploy the correction; the scan does not silently remove already-approved content.
- The code uses a bounded Gemini request over public metadata and approved portfolio text, not a trained model. It is a deterministic workflow with optional LLM drafting, not an autonomous multi-agent system. No guarantee of model accuracy or deployment/service availability is made.
- Project artworks are conceptual visual illustrations, not actual application screenshots. Replace with your approved screenshots or logos when available.
- Add your confirmed, public-safe CV PDF as public/resume.pdf and set the repository variable VITE_RESUME_URL to ./resume.pdf (or a trusted public CV URL). Add additional relevant verified credentials later. No personal phone number or unverified certificate is published here.

## Project data

Edit the approved JSON via a pull request to change titles, descriptions, status, technologies and repository links. Existing project card icons / accent colors are selected from the site design. New fields can be added in the app later.

## Ownership

Copyright © 2026 Shangethana Puvaneswaran. All rights reserved in original portfolio content. Third-party packages retain their own licences.
