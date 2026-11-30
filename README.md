# Explain-Back

A private demo-day rehearsal for a four-person student development team. Read a Python module, predict a score, and answer three questions. The team sees the number of people who passed on the current revision. A change to the bulk-discount threshold expires earlier passes.

## Run locally

Use Node.js 22+, npm, and Python 3. From this directory:

```sh
npm install
npm run dev
```

Open http://localhost:4173/. To serve the production version, run `npm run build` followed by `npm run preview` and open http://localhost:4174/. The built application loads its code and fonts locally. The research citations are optional external links.

## Verification

| Command | What it checks |
| --- | --- |
| npm run typecheck | TypeScript application |
| npm test | Scoring, flags, retries, revision-scoped coverage and option rotation |
| npm run verify:keys | Both Python revisions and output keys using CPython |
| npm run e2e | Production browser flows, keyboard, state, responsive layouts and screenshots |
| npm run build | Production files in dist/ |

The browser suite uses installed Chrome on Windows or Playwright Chromium elsewhere. Install Chromium with `npx playwright install chromium` if needed. Screenshots from the latest suite are in screenshots/.

## Product scope

| Status | Capabilities |
| --- | --- |
| Live | Prediction, private practice, flagging, scoring, duplicate prevention, revision expiry, resume, reset |
| Simulated | Four teammates, sample module counts, teammate passes, one pricing commit |
| Planned | Repository import with up to eight modules, Gemini question generation, Pyodide output verification, Firebase team sync and a UKWMS pilot |

## Known limitations

One module is playable and four show sample data. The bank is fixed and the answer keys are precomputed. There is no backend, identity verification or enforced closed-book mode. Anyone with access to this browser profile can inspect local data. A passing check is rehearsal evidence, not a verified grade. The product has not been validated with student teams yet.

## Decisions

- Only distinct IDs count for the active revision. Simulating all three other members disables the simulation button even if the visitor has not passed.
- Opening the simulated commit applies it. Closing the sheet or going back retains the revision. Reset restores the original revision.
- Review and draft data stay in this browser. Reset removes the demo storage key.
- The development server uses port 4173. The browser tests serve a production build on port 4175.
- Original Cluely reference downloads and previous static prototype assets are outside the Vite application and are excluded from the production build.

- The landing examples are local to their sections. A visitor's saved revision changes only after the explicit **Re-check cart/pricing.py** action and, if older progress exists, confirmation.
- The pricing comparison uses a unit price of 12000 and validates quantities 0 through 50 for members and non-members with CPython. The architecture and validation sections distinguish the working browser experience from planned integration and pilot work.
- **Practice, privately** is the sole pinned story. Tablet, mobile, OS reduced motion, and the temporary `?motion=off` or `?still=1` QA mode use the stacked layout. The URL setting is not saved.
- App state keeps the existing hash routes and storage key. The hero and examples reuse the existing data, with wrapped code where space is limited.

## Attribution

Implementation by Codex; prompt authored with Claude. Team review of the submitted content is pending confirmation. React 18, Vite, Motion, TypeScript, Vitest and Playwright support this implementation. Geist and Geist Mono are self-hosted Fontsource variable fonts under the SIL Open Font License. Research references appear under Sources on the home page.
