# Megat Ameer Izzuddin — Student Portfolio

A React portfolio for a Computer Science student specialising in Soft Computing at UiTM. The design uses a warm, approachable student-portfolio style with photo galleries, project showcases, education, experience and activities.

## Stack
- React 19
- Vite 8
- JavaScript (ES modules)
- React Router 7
- Motion for React
- Lucide React
- CSS Modules and CSS design tokens

## Requirements
- Node.js 20.19+ or 22.12+
- npm 10 or a compatible recent npm release

## Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## Add your photographs
See `public/images/PHOTO-GUIDE.md` for the exact filenames and folders. The homepage and project pages already have image positions. Until you add your own photos, these positions show labelled placeholders instead of broken image icons or unrelated stock photos.

Suggested photographs:
- A friendly profile portrait and a campus photo.
- KeretaCare app screenshots (dashboard, vehicle profile, battery and tyre results).
- Approved TRIDENT detection and evaluation visuals, plus an exhibition photo.
- University activity photos (Festival of Ideas, MINDEF Innovation Day, SEDIC, hackathon, tutoring and SULAM activity).
- Only anonymised and approved Windows 11 migration/workplace visuals.

Do not publish transcripts, identity documents, student IDs, residential addresses, private workplace records, restricted project material, or photos of other people without permission.

## Project structure
```text
public/
  images/                 Profile, project and university activity images
  documents/              Public-safe resume PDF
src/
  app/                    Application and route configuration
  components/             Shared layout and UI components
  data/                   Portfolio content and photo gallery data
  pages/                  Homepage and project detail pages
  sections/               Reusable page sections, if added later
  styles/                 Design tokens and global styles
```

## Resume
Place a public-safe PDF at `public/documents/resume.pdf` and set `resumePath: '/documents/resume.pdf'` in `src/data/profile.js` when it is ready. Remove referee contact details and any sensitive personal information before publishing.

## Git
```bash
git add .
git commit -m "Refresh portfolio as a student photo portfolio"
git push
```
