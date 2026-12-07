# BMW Motion Experience

A React + Vite landing page with a GSAP ScrollTrigger pinned canvas hero. The supplied 480-frame sequence is converted to WebP and organized into six separate folders directly under `public`: five folders contain 90 frames each, and the last contains 30.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

This project includes `.github/workflows/deploy.yml`. Push to the `main` branch, then in GitHub open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow builds the site and publishes `dist/` automatically.
