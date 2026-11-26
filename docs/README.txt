SOLARWATT PRO — document library
===============================

This folder holds the PDFs that ship with the app. Every row in KB.docs points here
by a fixed file name, so the link an installer uses never changes.

The names are fixed on purpose. Do not rename a file to publish a revision:

    battery-vision-2-1-user-manual.pdf
    battery-vision-2-1-installation-guide.pdf
    battery-warranty-policy-au-nz.pdf
    vision-one-1-1-user-manual.pdf
    vision-one-1-1-installation-guide.pdf
    vision-three-1-1-user-manual.pdf
    vision-three-1-1-installation-guide.pdf
    inverter-warranty-policy-au-nz.pdf
    datasheet-battery-vision-2-1.pdf
    datasheet-vision-one-1-1.pdf
    datasheet-vision-three-1-1.pdf

To publish a new revision
-------------------------
1. Overwrite the old PDF with the new one, keeping exactly the same file name.
2. Update the 'version' text on that row in kb.js (e.g. V1.0.1 · 2026-08-20) so the
   app shows which revision an installer is reading.
3. Commit and push. Nothing else changes: no new link, no new row, no rebuild.

What installers see
-------------------
The app fetches the PDF when the row is tapped. Online, that is always the file on
the server, so a replaced manual shows the new revision as soon as it is pushed.
That copy is also cached on the phone, so it keeps opening with no signal after the
first view. A technician who taps "Save a copy to this phone" pins their own copy,
and that one wins over the server copy until they remove it.

Public hosting
--------------
This folder is served from the same GitHub Pages site as the app, so the PDFs are
public — the same documents Solarwatt already publishes on assets.solarwatt.de.
Keep the total under 1 GB, and no single file over 100 MB.
