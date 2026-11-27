# SOLARWATT PRO — installer app (iOS test build)

A mobile app built from the Knowledge section of the SOLARWATT Service Portal. It runs
offline, installs to the iPhone home screen, and needs no App Store account.

## What is in the folder

| File | Purpose |
| --- | --- |
| `index.html` | The app: shell, styling and logic in one file. The header mark and the footer lockup are embedded as images inside it, so branding works even if `brand/` fails to upload |
| `kb.js` | All knowledge content — products, playbooks, alarms, checklist, warranty |
| `art.js` | The eight schematic drawings as SVG strings (generated — do not hand-edit) |
| `manifest.json` | App name, icon and standalone display mode |
| `sw.js` | Service worker — caches the app so it works with no signal |
| `icons/` | Home screen icons (iOS 180px, Android 192/512, maskable, inverse) |
| `brand/` | The mark, the lockup, iOS launch screens and the icon/identity builder |
| `brand/build_identity.py` | Rebuilds the whole icon set from the master logo in one run |

Nothing here talks to a server. Checklists, notes and photos stay in the phone's own
storage (IndexedDB). A job leaves the phone only when you tap Share or Email.

## The identity

The swirl is not redrawn. `brand/build_identity.py` reads the supplied master PNG
(`Solarwatt logo small.png`, 159 × 207 px, brand teal **#064349**), solves the edge alpha
from the white/mark mix so the knockout has no white fringe, and composites it onto
each tile. Anything upstream of the app — icons, launch screens, the header lockup — comes
out of that one file, so the mark can never drift.

- **Icon:** full-bleed `#064349` tile, white mark at 60% width. Rounded variants carve a 22.2% corner radius; the maskable one pulls the glyph in to 52% so Android's own mask cannot clip it.
- **Inverse:** white tile, brand mark, hairline edge — for launchers that need a light icon.
- **Lockup:** the mark plus the words *SOLARWATT PRO*, set in Bahnschrift (a DIN-style face already on every Windows machine) at 7% tracking.
- **Launch screens:** 1170 × 2532 and 1179 × 2556, teal field with the white lockup.

Two notes on the source file: it is mark-only, so the **wordmark is typeset, not official** —
if the brand team has the real wordmark, drop the file in and the lockup gets rebuilt from it.
And because the PNG is only 117 px across the mark, everything is composed at native size
and never upscaled; for print or a large banner ask for the vector master.


## Getting it onto the iPhone

A PWA has to be served over HTTPS before iOS will install it. Three ways, cheapest first.

### 1. Netlify Drop — about two minutes, free

1. On the Mac or PC, open https://app.netlify.com/drop and sign in (free tier).
2. Drag the whole `field-guide` folder onto the drop zone.
3. Netlify returns a URL like `https://calm-pine-4821.netlify.app`. Open it on the phone.

To update later, drag the folder again or connect it to a Git repo.

### 2. Cloudflare Pages — free, also fine

Create a project, choose "Direct upload", upload the folder, and you get
`https://<project>.pages.dev`.

### 3. GitHub Pages — free, and the one that keeps updating itself

GitHub Pages is worth the extra ten minutes because a `git push` replaces the drag-and-drop,
and every installer opening the same URL gets the new build. Step by step, from this folder:

**One-time setup**

1. Create a free account at https://github.com, then a **new repository** — name it
   `solarwatt-pro`, set it **Public**, and do not add a README, `.gitignore` or licence
   (the folder already has its own).
2. On the computer, open a terminal in the folder **above** `field-guide` and run:

   ```
   cd field-guide
   git init
   git add .
   git commit -m "SOLARWATT PRO, first build"
   git branch -M main
   git remote add origin https://github.com/<your-user>/solarwatt-pro.git
   git push -u origin main
   ```

   The first push asks for credentials. GitHub no longer accepts an account password —
   create a **personal access token** (Settings → Developer settings → Personal access
   tokens → Fine-grained → tick *Contents: Read and write* on this repo) and paste it
   where the terminal asks for the password.

3. In the repo: **Settings → Pages**. Under *Build and deployment*, set **Source** to
   *Deploy from a branch*, **Branch** to `main` and the folder to `/ (root)`. Save.
4. Wait one to three minutes. The URL appears at the top of that page:
   `https://<your-user>.github.io/solarwatt-pro/`. Open it on the phone and add to the home
   screen as below.

**Every update after that**

```
git add .
git commit -m "what changed"
git push
```

Pages republishes in about a minute. Three things to remember:

- **Upload with git or GitHub Desktop, never by dragging loose files into the browser's
  upload box.** The browser's uploader drops the folder structure, so `brand/` and `icons/`
  never arrive and the app loads with a broken logo. GitHub Desktop keeps the subfolders.
- **Bump the cache.** Open `sw.js` and change `solarwatt-pro-vN` to the next number in the
  same commit, or installed copies keep serving the old files from cache.
- **The app must sit at the repo root.** If you push the *contents* of `field-guide` to
  the repo root (not the folder itself), the URL stays clean:
  `https://<your-user>.github.io/solarwatt-pro/`. Pushing the folder as a subdirectory still
  works — the app just lives one level deeper in the URL.

Cost: nothing. A public repo on a free account has Pages enabled by default. Private repos
need a paid plan, which is the only reason to prefer Netlify or Cloudflare.

### Install on the phone

1. Open the URL in **Safari** (not Chrome, not the in-app browser in WhatsApp or Teams).
2. Tap the Share button (square with an arrow).
3. Choose **Add to Home Screen**, then **Add**.
4. Launch from the home screen icon. It opens full screen with no Safari bars.

Airplane mode test: turn on flight mode, launch the icon, and the checklist should still
open. If it does, the service worker cached correctly.

### Desktop preview without hosting

Double-click `index.html`. The app runs, but Safari on iOS will not install a page opened
from a file, and the offline cache will not register — that is why hosting is needed.

## What the app does

**Install** — a five-stage, 34-step commissioning checklist. The wording adapts to the
chosen model and battery: pick "no battery" and the battery steps disappear, the DC
maximum becomes 600 V or 1,000 V DC, and the mounting mass changes. Each step takes a
tick, a note and a photo. After the steps, the fifteen mandatory photo sections are filled
from the checklist screen — as many photos as the site needs, a battery stack taking one
per module label. Finishing builds a record you can send three ways: as a PDF (with every
photograph), as text, or by email.

**Troubleshoot** — pick the inverter and the symptom, and the app filters 16 playbooks to
the ones that fit that model and battery. Each check can be answered OK / Problem /
Can't check. Mark one as Problem and the escalation pack opens with the fields support
actually asks for (serial, firmware, alarm code, DC and AC readings, photo), then drafts
the message. The stop point is shown before the escalation, not after.

**Knowledge** — three products with full specifications and model tables, 55 alarm codes, eight
full schematics you can pan across, warranty terms and the document library.

The alarm list is wired to the work, not to a symptom family. Tap a code and you get one of
two things:

- **A code with a site remedy** (grid voltage, PV polarity, BMS comms, insulation and so on)
  offers *Site checks* — the checks that cover that specific family of fault, headed with the
  code's own meaning and the manual's own action line — plus *Escalate*.
- **A code with nothing safe to do on site** (S1, S2, M1, M2, Eps Relay, the EEPROM, relay,
  buck/boost and master-slave comparison faults) offers *Escalate this code* only. There is
  no routine checklist behind it, because a stuck relay is a depot repair. The escalation
  screen opens with the code already filled in.

Which code routes where is one table, `KB.alarmSite`, in `kb.js`: a playbook id, or `null` for
escalate-only.

**Jobs** — every checklist and escalation saved on the phone, with progress, resume,
share and delete. Everything works in flight mode.

The sun icon in the header toggles sunlight mode: higher contrast, slightly larger type,
for reading outdoors. The person icon opens **Your details** — name, company, email, phone,
then the accreditations on their own lines: SOLARWATT accreditation number, SAA
accreditation number, electrical contractor licence number and the licence issuing state
chosen from a list (ACT, NSW, NT, QLD, SA, TAS, VIC, WA). Those lines are stamped onto
every escalation and every commissioning record — the licence prints as `QLD · ECL-77431`
in the site/equipment table — so service knows who was on site and how to call back. They
stay on the phone.

## The PDF sheet

The commissioning record and the escalation pack can each leave the phone as one PDF that
carries the readings, the checks and the photos taken inside the app.

- **Built on the phone.** No library, no server: the page layout, the type and the JPEG
  photos are written into the file by the app itself (`pdfBuild` in `index.html`). A full
  34-step sheet with ten photos is roughly 2 MB.
- **Only app photos.** The photos in the sheet are the ones taken for that step in the
  app. Nothing is read from the phone's photo library.
- **The fifteen mandatory photo sections.** After the commissioning checklist the record
  screen offers *Minimum installation photo checklist*: the 15 shots the brand requires,
  in the five official groups (A installation overview 3, B product identification 3,
  C electrical connections 4, D Australian safety labels 2, E commissioning 3). Each row
  is the number, the title and one line on what to photograph, with a camera button that
  takes the first photo. Once a photo is there it drops into the strip under the wording
  and the camera button stays — so a battery stack takes one photo per module label, six
  or ten on line 06, up to twelve on any one section. Tap a thumbnail to see it full size
  and to replace it, × to remove just that one. The panel is the same screen whether you
  reach it from the checklist or from the record.
  In the PDF a section with one photo prints in the two-up grid; a section with several
  gets its own block of smaller frames, three per row, captioned *06 · 2 of 6*; anything
  not taken stays visible as a grey *Not taken — 04 Inverter identification · …* line, and
  the heading reads *15 of 15 · 21 photos*. Every section filled makes the sheet complete.
- **Up to six photos on an escalation.** The escalation pack keeps a list rather than one
  slot: `Add another photo` takes or picks the next one, each thumbnail has an ×, and the
  PDF prints them two per row, numbered, under a *Photos taken on site* heading. Jobs saved
  with the old single photo still print it.
- **Sent through the share sheet.** `Send the PDF` hands the file to iOS (`navigator.share`
  with the file attached), so it can go by Mail, message, WhatsApp or into Files. On a
  desktop browser the same button downloads it instead.
- **Layout.** A4. Teal header with the mark, the document title, the job reference and the
  date; a status line (complete or incomplete); site and equipment table; steps checked,
  photos and notes counts; then each stage with a tick, the step wording, the note in
  italics and the photo under it with a caption; a list of steps not verified on site; the
  photo checklist grouped A–E, two frames per row; signature and date lines. Escalations
  get the alarm code callout, the readings table, every check with its OK / Problem / Not
  checked result, and what support asked for.
- **Email still sends text.** `mailto:` cannot carry an attachment. Share or save the PDF
  first, then attach it in Mail.

## Documents

All eleven PDFs ship in `docs/` and are served from the same GitHub Pages site as the app,
so the link an installer taps never changes. Each row in `KB.docs` carries
`file: 'docs/<fixed-name>.pdf'`; the fixed names are listed in `docs/README.txt`.

**To publish a new revision:** overwrite the PDF, keeping the same file name, update the
`version` text on that row in `kb.js`, then commit and push. That is the whole job — no new
link, no new row, no rebuild. Installers see the new file the next time they open the app
with a connection, because the service worker fetches `/docs/` network-first and only falls
back to its cached copy when offline.

Resolution order when a row is tapped: a copy saved on that phone, then the shipped file,
then an optional `url` fallback, then the Files/iCloud picker. So an installer who tapped
*Save a copy* keeps their pinned copy; everyone else gets the current revision.

Two consequences worth knowing:

- **First open of each PDF needs a connection.** The app does not pre-download 66 MB on
  install; the file is fetched when tapped and cached on the phone afterwards, so it opens
  offline from then on.
- **Saved copies are per phone.** Replacing a manual on the server cannot overwrite a copy a
  technician pinned themselves. For a revision that must reach everyone, tell them to remove
  their pinned copy (or reinstall the app) once.

The Docs tab header states how many of the eleven are available, and each row shows *Open*.


## Editing the content

All wording and figures live in `kb.js`. Change a spec, add a playbook, add an alarm —
no need to touch `index.html`. Then update `KB.version` at the top of the file so the app
shows which release a technician is reading, and bump `CACHE` in `sw.js` so phones pick
up the new copy.

Adding a playbook: append to `KB.playbooks` with `fam` (`one`, `three`, `bat` or `any`),
`cats` matching an entry in `KB.categories`, `checks` (array of strings), `stop` and
`escalate`. It appears automatically under the matching model and symptom.

**Per-code steps.** `KB.alarmSite` currently sends each of the 55 codes to the checks that
cover its family, which is honest but generic: a Grid Volt Fault and a Grid Freq Fault get
the same five checks. To give every code its own steps, two things are needed — the alarm
table from each manual (code, meaning, cause, action, model, page) and the service team's
agreed first three checks per code. Then each code gets its own playbook id in `alarmSite`
and its own `KB.playbooks` entry, and the family playbooks stay as the fallback. Nothing in
`index.html` has to change.

## Deliberate limits in this build

- **The PDF is a record, not a form.** It prints what was recorded on the phone. It does
  not sign, does not sync and cannot be edited after it leaves; reopen the job to change
  anything and send a fresh copy.
- **Sharing needs a real browser surface.** The share sheet works in Safari and on the
  installed icon. Inside some in-app browsers the file falls back to a download instead.
- **The schematics are aids, not the manual.** All eight are in the app as vector art,
  lifted from the portal's own drawings into `art.js`. Each opens at readable scale and
  pans sideways; fit-to-width shows the whole sheet. Where a drawing and the installation
  guide disagree, the guide wins. No PNG export yet.
- **Document PDFs ship in `docs/`, 66 MB total.** They are fetched on first tap rather than
  pre-downloaded, so the first view of each manual needs a connection; after that it opens offline. Only titles and versions ship inside `kb.js`.
- **No cloud sync.** A job lives on the phone that made it. Two technicians do not see
  each other's jobs, and a deleted home screen icon deletes its records.
- **iOS storage can be reclaimed.** If the icon goes unused for weeks, iOS may clear the
  cache — reopen it online once and it re-caches. Saved jobs sit in IndexedDB, which
  survives longer, but is not permanent.
- **Branding.** The app is named SOLARWATT PRO and every escalation goes to
  `service@solarwatt.com.au`, so the name on the header and the address on the escalation
  pack agree. If the service inbox moves, change it in two places in `kb.js`: the warranty
  `email` field and the sentence in the warranty `escalate` line. The escalation pack and
  the mail link both read from there.

## Field safety

The app reproduces the portal's rules verbatim, including the stop points, the
"do not reconnect" alarm flags and the rule that nobody promises a replacement, rebate or
credit before Product support accepts a claim. It is a guide for a competent installer,
not a substitute for the installation manual or the wiring rules.
