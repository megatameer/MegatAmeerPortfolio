# Phase 4 — Website Development Update

## Implemented

- Expanded the homepage into a complete Technical Field Journal experience.
- Reworked the hero into a hybrid editorial cover with a CSS-built portfolio index visual.
- Added the full profile, professional experience, project exhibits, capabilities, education, coursework, awards, activities, certifications, languages and contact sections.
- Redesigned the three project pages as distinct case studies:
  - KeretaCare — Product Journal
  - TRIDENT — Technical Dossier
  - Windows 11 Migration — Operations Report
- Added project architecture, model evaluation, technical notes, workflow diagrams, project contributions and technology indices where supported by the available project information.
- Added portfolio source, LinkedIn, GitHub and email links.
- Added a skip-to-content link and a Carbon & Oxide favicon.
- Updated the README with asset and privacy guidance.

## Important content notes

- CSS-built project artwork is illustrative, not a captured application screen or real detection result.
- Genuine KeretaCare screenshots and approved TRIDENT visuals still need to be supplied.
- Windows 11 migration material should remain anonymised and must not expose internal workplace information.
- The resume download remains disabled until a public-safe PDF is prepared.
- Reported model results are experimental held-out results, not guarantees of real-world performance.
- The 216 figure refers to all assigned IT service requests handled during the internship, not Windows 11 migration cases.

## Apply this update to the existing local project

1. Extract this update archive to a temporary folder.
2. Copy the `src` folder, `public` folder, `index.html` and `README.md` into the existing `C:\Projects\megat-portfolio` folder.
3. Allow Windows to replace matching files.
4. Keep the existing `.git` folder and `node_modules` folder. Do not delete or replace them.
5. In VS Code, run:

```powershell
npm run dev
```

6. Check the homepage and open all three project pages.
7. Then run:

```powershell
npm run build
git status
git add .
git commit -m "Build Technical Field Journal portfolio"
git push
```

## Validation performed for this update

- JavaScript and JSX syntax parsing/transpilation checks passed.
- CSS syntax parsing passed.
- 30 relative imports were checked.
- 178 CSS Module references were checked.
- Portfolio data records were loaded and checked.

A Vite production build was not run in this packaging environment because npm dependency installation timed out. The existing local project already has dependencies installed; run the commands above locally to verify the updated files.
