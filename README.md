# Megat Ameer Izzuddin — Technical Field Journal

A React portfolio starter built around the approved **Carbon & Oxide** visual identity.

## Stack

- React 19
- Vite 8
- JavaScript (ES modules)
- React Router 7 (declarative routing)
- Motion for React
- Lucide React
- CSS Modules and global CSS design tokens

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

## Project structure

```text
public/                 Static assets and downloadable documents
src/
  app/                  Application and route configuration
  components/
    layout/             Site-wide layout
    navigation/         Top navigation and section index
    ui/                 Small reusable interface elements
  data/                 Portfolio content kept separate from layout
  pages/                Homepage and project detail routes
  sections/             Homepage sections
  styles/               Design tokens, global rules and motion styles
```

## Add real assets

- Put an approved public resume PDF at `public/documents/resume.pdf`.
- Put real KeretaCare screenshots in `public/images/keretacare/`.
- Put approved TRIDENT visuals in `public/images/trident/`.
- Put approved, anonymised Windows migration visuals in `public/images/windows-migration/`.
- Put an approved profile image in `public/images/profile/`.

Do not place transcripts, identity documents, private workplace records, personal addresses, student IDs or confidential project material in `public/`.

## Git setup

After extracting this folder:

```bash
git init
git add .
git commit -m "Initial portfolio foundation"
```

Create an empty repository in your GitHub account, then connect it using the repository URL shown by GitHub:

```bash
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Do not paste a GitHub token or password into the project files or chat.

## Deployment

The included `vercel.json` rewrites project routes to the Vite entry point so direct navigation to project URLs works on a static Vercel deployment. Connect the GitHub repository to Vercel when the repository is ready.

## Content status

The initial copy and project metadata are a working scaffold based on the provided resume and project context. Project screenshots, detailed contributions, public profile URLs and the public-safe resume are still required before launch.
