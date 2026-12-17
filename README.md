# emiliochacon.dev

Source of [emiliochacon.dev](https://emiliochacon.dev): a two-page site about my work in
Technical Customer Success and customer-facing engineering.

- `/`: Technical Customer Success Manager (`/csm/` redirects here)
- `/fde/`: Forward Deployed Engineer

Built with React 19, Vite and Tailwind CSS 4, hosted on Netlify. All copy lives in
`src/content/*.json`, and a content validator runs before every build.

## Run it

```bash
npm install
cp .env.example .env   # PostHog variables: required by npm run dev
npm run dev
```

`npm run check` runs lint, tests, content validation and the production build.

## How it was built

The site follows an AI-native lifecycle (plan, design, build, test, deploy, maintain).
Each change starts as an intent file. See [`docs/sdlc/`](docs/sdlc/) and [`CLAUDE.md`](CLAUDE.md).
