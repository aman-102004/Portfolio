# Aman Vishwakarma — React Portfolio

A React + Vite conversion of the supplied portfolio design, personalized using the supplied resume and profile photograph.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build for deployment
Run `npm run build`. The production site is generated in `dist/`.

## Included
- Responsive dark/light portfolio design, animated particle background, typing effect and project filters.
- Resume PDF download and supplied profile photo.
- FitFinder and WanderLust project summaries based on the resume.
- Contact form opens the visitor's email app addressed to `amanvish7870@gmail.com`.

## Before publishing
- Replace the generic GitHub, LinkedIn and LeetCode profile links in `src/portfolioMarkup.js` with your exact profile URLs.
- Add your actual repository URLs to the project cards in `src/portfolioMarkup.js`.
- The supplied resume does not list live project/demo URLs, so none have been invented.
- The contact form currently uses `mailto:`. A server-backed form requires deployment of a backend and email credentials.
