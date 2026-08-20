# Video Editor Portfolio

A polished React + TypeScript + Vite portfolio based on the supplied Google AI Studio code, with the major functional and content issues fixed.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Before publishing

Edit `src/config.ts`:
- name
- location
- email
- profile image path
- showreel video URL
- social URLs
- contact endpoint

Replace the sample portfolio placeholders in `src/main.tsx` with real projects.

No fake testimonials, client names, statistics, results, or unsupported delivery claims are included.

## Assets

The supplied profile photo is already included as `public/assets/profile.jpg`. Add your showreel and real portfolio media to `public/assets/`, then update `src/config.ts` and the portfolio data.

The contact form is in demo/validation mode until `contactEndpoint` is configured.
