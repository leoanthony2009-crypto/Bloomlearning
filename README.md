# BLOOM Learning Labs

Short, practical professional learning for educators. One course is live in the catalogue: Lab 01, Exploring AI as a Pastoral Resource (BRFS-AI-PAST-01).

- `site/` is what gets published. Plain HTML, CSS and JavaScript modules, with no build step.
- `site/labs/` holds the catalogue and each course's content.
- `netlify/functions/` holds the optional certificate register.
- `tools/` rebuilds the fonts, badge, poster and handout.
- `tests/` holds the browser checks.

Read [DEPLOY.md](DEPLOY.md) before publishing.

## Run it

```
npx serve site
```

Away from the live addresses in `site/js/config.js`, registering and feedback work on screen but send nothing.

## Test it

```
npm install --no-save playwright axe-core && npx playwright install chromium
node tests/regression.mjs
node tests/access.mjs
```

The tests use fictional data and never contact the live site.
