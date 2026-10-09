# Castle Tire Shop — Vercel-ready prototype

A responsive, dependency-free web prototype for daily jobs, digital vehicle inspections, attachments, vehicle history, and branded customer report previews.

## Important: prototype, not a production customer system

This is working front-end prototype code. It uses fictional sample records and stores changes in this browser only. There is **no employee authentication, shared cloud database, real SMS sending, or remotely shareable customer report**. The technician switcher is a demo control, not a login. Do not enter actual customer information. Clearing browser storage deletes records and attachments. Media storage is subject to device/browser quotas and eviction.

The custom source is included without a paid framework, hosted developer service, or external runtime dependency. Hosting accounts and repositories can be created and controlled by Castle Tire Shop. Production cloud storage, SMS, and authentication will require separate implementation and service accounts.

## Deploy to Vercel

1. Extract this ZIP. Put the contents of `castle-tire-prototype` in a GitHub repository that you control. `package.json` and `vercel.json` should be at the repository root.
2. In Vercel, add a new project and import that repository.
3. Select **Other** as the framework preset. Use build command `npm run build` and output directory `dist`. The supplied `vercel.json` also sets these values. No environment variables are needed.
4. Deploy and open the generated HTTPS URL. Vercel handles the HTTPS certificate. A custom domain is optional.

Alternatively, with the Vercel CLI already installed, run `vercel` from the project directory, review the preview deployment, then run `vercel --prod` when ready. The app uses hash routes, so no SPA rewrites are required.

## Run locally

Requires Node.js 20 or newer. No npm packages need to be installed.

```sh
npm run dev
```

Open `http://localhost:3000`. To check and build:

```sh
npm test
npm run build
```

`build.mjs` copies `public/` to `dist/`. Commit source files, not generated `dist/`.

## Included functionality

- Fictional sample jobs and daily status totals.
- Create a job, assign or claim a technician, change status, and search/filter the job board.
- Tire tread readings in 32nds, pad measurements in mm, rotor conditions, TPMS reference, suspension checkboxes, and alignment service codes matching the supplied inspection sheet.
- Green / yellow / red findings, per-category notes, and repair recommendations.
- Five-category completion checks before a job can be marked ready or completed. Reverting a category to uninspected returns a completed/ready job to In progress.
- Local photo/video attachments per inspection category via IndexedDB. JPG, PNG, WebP, MP4, WebM and MOV supported for upload, up to 25 MB each. Playback depends on device codecs; MP4 is recommended. HEIC conversion is not included.
- Customer/vehicle visit search and a New visit shortcut that carries forward vehicle details.
- Branded report preview, printing / Save as PDF, and a clearly labelled **unsent SMS preview**. Video clips do not play inside a PDF.
- JSON export of records, individual original-media downloads, and demo reset.
- Responsive layout, manifest and offline app-shell cache after the first successful visit. Installation availability depends on browser support.

## Quick demo walkthrough

1. Open the dashboard; create a job with fictional contact and vehicle details.
2. Click Accept job, or assign a technician during creation.
3. Fill in each inspection category, choose its condition, and save. Zero is a valid measurement; blank means unmeasured. Conditions are technician-selected, not an automated safety assessment.
4. Attach an image or short video to a category. Reload to confirm local persistence.
5. Rate all five categories and click Mark ready for review.
6. Preview the report. Print or save a PDF. Preview SMS to see the proposed message without sending it.
7. Search the vehicle history, create another visit, and try records/media export in Settings.
8. Repeat on a phone before showing the prototype to staff.

## Files

- `public/app.js`: screens, form handling, routing, uploads and report rendering.
- `public/model.js`: state rules, validation, fake sample data and safe HTML escaping.
- `public/storage.js`: browser records and IndexedDB media storage.
- `public/styles.css`: responsive interface and print styles.
- `public/sw.js`: first-visit app-shell caching for offline use.
- `vercel.json`: build settings and response security headers.
- `tests/model.test.mjs`: tests for completion rules, assignment, validation, search, routing and escaping.

Change colors in `public/styles.css` under `:root`. Edit fictional seed records in `public/model.js`, then use Settings → Reset demo data to reload them. Export anything you need before resetting. When changing the cached app shell, increment `CACHE` in `public/sw.js` so returning browsers receive a new offline cache. Close existing tabs and reload to allow a new service worker to activate.

## What must be built for production

1. Add employee authentication and server-enforced roles; never rely on a hidden UI or the local technician selector for authorization.
2. Move records into a shared database, with a stable customer ID and vehicle ID, migration scripts, transactional job claims, and audit history. The prototype groups visit information only through searchable values.
3. Move media to private object storage, with server validation, upload limits, malware checks, retention policies, and short-lived authorized access.
4. Generate revocable, unguessable customer report links on the server. A `#report/CT-1042` URL in this version cannot transfer data to another browser.
5. Connect an SMS provider on the server, collect appropriate consent, configure the sender, and handle delivery callbacks and opt-outs. Keep secrets out of browser code.
6. Add automated backups and restore checks, monitoring, error reporting, and a production security/accessibility/device review.
7. Implement multi-device synchronization and conflict handling if offline edits are needed. This prototype only caches a local shell and local data.

A production implementation could retain the interaction design while moving state and media into a portable API/database. No vendor-specific backend is embedded in this prototype.

## Validation performed

Model tests and production build are included and have been run. JavaScript syntax was checked. Interactive browser/device testing, actual Vercel deployment, and real phone camera/printing behavior have **not** been verified in this environment. Use the walkthrough above on iPhone, Android and desktop before relying on a demo.

## Data and source handover

All code in this package is editable. The project contains no API keys, customer records, paid assets, external fonts, analytics, or third-party JavaScript packages. The icon and vehicle illustrations are original simple SVG shapes. Node.js is used for local development/build only; the deployed prototype consists of static files. Infrastructure billing, if any, is directly between you and your hosting provider. No developer subscription is required to run this prototype.
