# muhammad-imam-hasan.com

My personal site: experience, projects, writing and competitive programming on one page.
Live at **[muhammad-imam-hasan.com](https://muhammad-imam-hasan.com)**.

![The portfolio home page in dark mode](docs/screenshot.png)

## Stack

- **React 19** and **Vite**, no UI or router libraries: one page in [`src/App.jsx`](src/App.jsx), styles in [`src/App.css`](src/App.css).
- Dark theme by default with a light toggle; the saved choice is applied in [`index.html`](index.html) before first paint, so there is no flash.
- Content (experience, projects, writing, problem-solving profiles) lives in plain arrays at the top of `App.jsx`, so updating the site means editing data, not markup.

## How it deploys

```mermaid
flowchart LR
    push["Push to main"] --> build["GitHub Actions<br/>npm install · vite build"]
    build --> s3[("S3 bucket<br/>dist/")]
    s3 --> cf["CloudFront<br/>invalidate /*"]
    cf --> site["muhammad-imam-hasan.com"]
```

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): it builds the site, syncs `dist/` to S3 with `--delete`, and invalidates the CloudFront cache. Bucket, distribution and AWS credentials come from repository secrets.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```
