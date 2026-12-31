# Portfolio automation — Vercel edition

This patch adds two GitHub Actions workflows and a Python automation script to your existing portfolio. It does not replace your website, CV, project data, README, or repository history. It does not create a second Vercel or GitHub Pages deployment.

## Install

1. Extract the patch and copy its `.github` and `scripts` folders and this setup guide into the root of `C:\Users\Lenovo\Desktop\portfolio\shangethana-portfolio`. Ensure the workflow files are under `.github/workflows/`, not a nested extraction folder.
2. Open Windows CMD in the portfolio folder. Run the two checks below before committing:

```cmd
python -m unittest discover -s scripts -v
python scripts/portfolio_workflow.py check
```

The second command verifies your existing project JSON schema and that the public project file and bundled source fallback contain the same list. If the lists differ, stop and review them manually; the automation will not overwrite them.

3. Commit the new files only:

```cmd
git add .github/workflows/project-review.yml .github/workflows/linkedin-draft.yml scripts/portfolio_workflow.py scripts/test_portfolio_workflow.py AUTOMATION_SETUP.md
git commit -m "Add approval-gated portfolio automation for Vercel"
git push origin main
```

## GitHub configuration

Open the **portfolio repository** (not the profile README repository).

- Settings → Actions → General → Workflow permissions: enable **Allow GitHub Actions to create and approve pull requests**. This workflow uses only a repository-scoped token; its code never approves or merges a pull request. If your policy disallows this setting, do not bypass it; use manual PRs.
- Settings → Secrets and variables → Actions → Variables: optionally set `PORTFOLIO_URL` to `https://shangethana-portfolio.vercel.app`. The script defaults to this confirmed URL.
- Optional AI-assisted LinkedIn writing: add the real Gemini API key as a repository **secret** named `GEMINI_API_KEY`, and set `GEMINI_MODEL` as a repository variable to a model ID available to your account. Without these settings a conventional draft is generated. Never put the secret in public files or Vite variables.
- Confirm Vercel still follows `main` as its production branch and that the portfolio's public `/data/projects.json` endpoint is accessible.

## First run

In Actions, open **Detect projects and request portfolio approval**, select main and Run workflow. A successful run that says there are no eligible revisions is normal when nothing has the readiness topic.

When a new project is ready, add the topic `portfolio-ready` to its PUBLIC owner-owned repository. Do not mark confidential projects. The regular scan runs every six hours, subject to GitHub scheduling delays; manual runs are also supported. The scan ignores private, forked, disabled, and archived repositories, and excludes the portfolio and profile repositories.

## Approval

The workflow opens one pull request at a time and asks project review questions. Only public repository metadata (name, description, language and readiness/topic metadata) is used. Review the proposal and edit the two project JSON files consistently on the PR branch if necessary. Your answers in a PR comment are not automatically converted into JSON. Verify title, status, actual tech stack, link, and approved descriptions. Merge only after you approve the content; close to reject that revision. No code automatically approves or merges the PR.

To avoid further review requests from new commits in an already approved repository, remove its `portfolio-ready` topic when done. A previously approved project that becomes private is not automatically removed from your portfolio; remove its public entry yourself.

## LinkedIn draft

After a project data change is merged into main, Vercel deploys through its connected Git repository. A separate GitHub Actions workflow waits up to 10 minutes until the actual public data endpoint matches the approved project list, verifies selected repositories are still public, and then creates a draft artifact.

Open Actions → **Prepare LinkedIn draft after Vercel deployment** → the successful run → Artifacts → **linkedin-drafts-review-before-posting**. Review and manually publish the draft. The artifact expires after 14 days.

If a rollout failed, was superseded, or did not complete before the check timed out, wait for the correct live deployment and run the same workflow manually, entering the exact approved project repository name. There is no direct posting to LinkedIn and no Vercel API secret required.

## Troubleshooting

- If project files differ, send the check output and repair both lists deliberately.
- If pull request creation is forbidden, verify repository Actions permissions. The workflow does not bypass branch protection.
- If a review branch exists but no PR, open a PR from that branch manually after inspecting it, or delete the unused branch only after verifying it contains no work worth keeping.
- Tests use local fixtures; the live GitHub and Vercel interactions must be verified after installation.
