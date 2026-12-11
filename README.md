# Azghin Pixel Portfolio

A responsive Next.js portfolio starter with a restrained pixel-art visual identity, subtle reveal animations, and a persistent light/dark theme toggle.

## Run locally

Requirements: Node.js 20.9+

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

Search the project for these placeholders and replace them:

- `YOUR_EMAIL@example.com` in `app/page.tsx`
- GitHub and LinkedIn profile URLs in the footer
- Add your actual CV as `public/cv.pdf`, then add a download link in the hero
- Add project repository/demo links when ready
- Verify project descriptions, status labels, and technology lists
- Add real project screenshots when available

## Customization

- Colors and layout: `app/globals.css`
- Portfolio content and project list: `app/page.tsx`
- Theme toggle: `components/theme-toggle.tsx`
- Scroll reveal behavior: `components/reveal.tsx`

The project uses CSS for the pixel illustration and subtle transitions, so there is no heavy animation dependency.
