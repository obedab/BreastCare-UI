# BreastCare UI

Web interface of BreastCare, a clinical decision-support tool that classifies breast tumors as
**benign** or **malignant** from the cell measurements of a fine needle aspiration (FNA) sample.

> This prediction is intended to support clinical decision-making and does not replace
> professional diagnosis.

It works with the [BreastCare API](https://github.com/obedab/breastCare-api), which runs the
trained models and stores the accounts and the history.

## Features

| Page     | What it does                                                                        |
| -------- | ----------------------------------------------------------------------------------- |
| Sign in  | One page to sign in, or to create an account (name, email, institution, role)       |
| Home     | Prediction from 10 measurements (Quick), 30 measurements (Advanced) or a CSV file   |
| Predict  | The same prediction tools without the banner                                        |
| History  | Every prediction with who made it, filters, patient ID search, details and deletion |
| Insights | Model comparison, ROC curves and confusion matrices from the real test results      |
| About    | How to use BreastCare, the models, the data and what to check before relying on it  |
| Contact  | Contact details, set in `src/config/contact.ts`                                     |

- Every page needs a sign-in. "Remember me" keeps the sign-in after the browser is closed;
  without it, it ends when the browser closes, which is safer on shared computers.
- Patient IDs (hospital case or sample number) link each result to the patient, in single
  predictions and CSV uploads.
- CSV upload: up to 1,000 patients, file preview, search and filter in the results, and
  download of the results.
- Users can delete only their own predictions; "Clear my history" deletes only theirs.
- Light and dark mode, a sidebar on large screens and a bottom bar on phones.
- Live model status in the top bar.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Recharts and Lucide icons. Prettier,
Oxlint, Husky and lint-staged keep the code formatted and checked.

## Getting started

You need Node.js 24 and the BreastCare API running on `http://127.0.0.1:8000`
(see its README).

```bash
git clone https://github.com/obedab/BreastCare-UI.git breastCare-ui
cd breastCare-ui
npm install
npm run dev
```

Open http://localhost:5173 and create an account. In development, Vite passes every
`/api/...` request to the API.

## Scripts

| Command                | What it does                                       |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the development server                       |
| `npm run build`        | Type-check and build the production files in dist/ |
| `npm run preview`      | Serve the build locally, to test it with the API   |
| `npm run lint`         | Check the code with Oxlint                         |
| `npm run format`       | Format every file with Prettier                    |
| `npm run format:check` | Check the formatting without changing files        |
| `npm run check`        | Formatting, lint and build: run before every push  |

Every commit is formatted automatically by a pre-commit hook.

## CSV format

One row per patient, with a header row:

- a patient ID column named `patient_id`, `case`, `sample_id`, `MRN` or `id` (optional but
  recommended)
- the 30 measurement columns, such as `radius_mean`, `texture_se` and `concave points_worst`

Other columns, such as `diagnosis`, are ignored. **Download a sample file** in the CSV tab gives
a template. Use the hospital case or sample number, never the patient's name.

## Settings to adapt

| File                         | What to change                                          |
| ---------------------------- | ------------------------------------------------------- |
| `src/config/contact.ts`      | Organization, email and phone shown on the Contact page |
| `src/config/institutions.ts` | Institutions and roles offered when creating an account |
| `.env.production.local`      | `VITE_API_URL`, only if the API is on another address   |

## Project structure

```text
src/
  auth/          sign-in state, saved token, protected pages
  components/
    layout/      sidebar, bottom bar, top bar, user menu, theme toggle, model status
    prediction/  forms, CSV upload and the result card
    dashboard/   banner and info cards of the Home page
    history/     record dialog
    insights/    charts and confusion matrix
    common/      logo and icons
  config/        contact details, institutions and roles
  pages/         one file per page, including the sign-in page
  services/      api.ts: every call to the API, with the sign-in token
  types/         the shapes of the API responses
  utils/         measurement definitions, validation and formatting
  hooks/         theme and model status
  styles/        Tailwind theme, light and dark colors
```

## Deployment

```bash
npm ci
npm run build
```

This creates static files in `dist/`. Serve them with any web server, and send `/api/...` to
the BreastCare API on the same server; then no extra setting is needed. Send every page that is
not a file to `index.html`, so that links such as `/history` work when opened directly.

If the API runs on another address instead, set `VITE_API_URL` before building (see
`.env.example`), and add the UI address to `BREASTCARE_CORS_ORIGINS` in the API.

## Clinical use

Before routine use in a hospital, BreastCare needs validation on confirmed local cases, the
approval of the hospital and the regulator, approval of new accounts by an administrator,
password reset, and hosting on a secure, hospital-approved server with HTTPS.
