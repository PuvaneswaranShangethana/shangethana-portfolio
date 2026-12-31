# Shangethana Puvaneswaran — Developer Portfolio

**Building beyond boundaries.**

A personal portfolio showcasing my software engineering projects, AI-powered applications, full-stack development skills, education and professional profile.

[Live portfolio](https://shangethana-portfolio.vercel.app) · [GitHub](https://github.com/PuvaneswaranShangethana)

## Features

- Cinematic, responsive glassmorphism interface with interactive 3D-style visuals
- Light and dark themes
- Searchable, filterable project showcase
- Technology stack, education and professional information
- CV viewing and professional contact links
- Reduced-motion alternatives

## Technology stack

- **Frontend:** React, JavaScript and CSS
- **Build tooling:** Vite, npm and ESLint
- **Hosting:** Vercel
- **Version control:** Git and GitHub

## Run locally

Use Node.js 24, matching the environment used to build this project.

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal, normally `http://localhost:5173/`.

To check and preview a production build:

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

The production portfolio is hosted on Vercel:

**https://shangethana-portfolio.vercel.app**

The Vercel project is connected to the GitHub repository's `main` branch. After reviewing changes, commit and push them to `main` to trigger a production deployment. Check the Vercel dashboard for successful deployment.

- Build command: `npm run build`
- Output directory: `dist`

GitHub Pages is not required for the production site.

## Updating portfolio content

Update the approved project data in `public/data/projects.json` if present. If the application also uses `src/data/projects.json` as its bundled fallback, keep the two project lists consistent. Review project titles, descriptions, technologies, screenshots and links before publishing.

Use the existing CV filename in `public/` and ensure the View CV button links to that exact file. Publish only a CV appropriate for public access.

## Project approval and automation

An earlier version of the project included GitHub Actions for detecting public repositories, proposing portfolio updates through pull requests, and preparing LinkedIn announcement drafts. This automation needs to be verified against the current repository and adapted to the Vercel deployment before it is relied upon.

The intended workflow is:

1. Develop and test a project.
2. Mark an approved public repository with the `portfolio-ready` topic.
3. Review the proposed project metadata and answer any questions needed to confirm the portfolio entry.
4. Approve the changes through a pull request.
5. Verify that Vercel successfully deploys the approved changes.
6. Review the project's LinkedIn announcement draft and publish it manually.

Optional Gemini-assisted drafting must use a GitHub Actions repository secret for `GEMINI_API_KEY` and a supported `GEMINI_MODEL` repository variable. The public portfolio URL is `https://shangethana-portfolio.vercel.app`.

The portfolio does not publish LinkedIn posts automatically. Any AI-generated content must be reviewed before publication.

## Security and privacy

- Keep private repository content, API keys, passwords and credentials out of public project data.
- Never commit `.env` files, service account keys, `node_modules/` or generated build output.
- Vite variables beginning with `VITE_` are public client-side configuration, not secret storage.
- Use approved project images and descriptions, and review the public CV for sensitive information.

## Ownership

Copyright © 2026–2027 Shangethana Puvaneswaran. All rights reserved in original portfolio content. Third-party packages retain their own licences.
