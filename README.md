# TaskGlow

A bilingual Hindi + English animated todo list and personal AI/ML + DSA study planner for Ashish Kumar Dubey. It includes a seven-week routine, progress tracking, light/dark mode, animated task interactions, and 3D-style motivation cards.

![TaskGlow dashboard](assets/screenshots/taskglow-dashboard.png)

## Run locally

```bash
pnpm install
pnpm dev:static
```

Open `http://localhost:3000` in your browser. For a production static build:

```bash
pnpm build:static
```

The static output is written to `dist/public`.

## Netlify settings

Use the GitHub repository `codeash007/taskglow` with these build settings:

- Build command: `pnpm install --frozen-lockfile && pnpm build:static`
- Publish directory: `dist/public`
- Site name: `taskglow007`

Tasks, language preference, and theme preference are stored in browser localStorage. They do not sync between devices.
