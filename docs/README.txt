Put the manual PDFs in this folder to ship them inside the app.

The file name must match the one you set on the matching row in KB.docs, e.g.

  KB.docs: { title: 'Battery vision 2.1 user manual', ..., file: 'docs/battery-v21-user-manual.pdf' }
  file on disk: docs/battery-v21-user-manual.pdf

Rows that have a file show "Open" in the app and work offline for every installer.
Rows without one show "Add file", which asks the phone for a PDF the first time.

Keep names lowercase, no spaces. Total size of everything here is downloaded on first
launch, so keep it to the two or three documents installers actually reach for.
