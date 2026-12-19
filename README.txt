UNITED GLOBAL PUBLIC SCHOOL: UPGRADED WEBSITE

Pages: Home, About, Academics, Facilities (new), Admissions, Contact.
Open index.html in a browser, or upload the complete folder to Netlify.

WHAT CHANGED
- New child-friendly + professional theme (fonts: Baloo 2 + Nunito Sans, colours from the school logo).
- Many animations: preloader, scroll progress bar, typing headline, floating objects, flip cards, counters,
  tabs, timeline, 3D tilt cards, confetti, kids memory game. Reduced-motion is respected.
- Long home page, 12 facilities, "For Parents / For Students" switch, Google Map embed + directions button.
- All old photos removed (except school logo). New illustrated images are in assets/img/ (SVG).
  To use REAL photos later: put them in assets/images/ and replace the url(...) / src paths.

IMPORTANT BEFORE PUBLISHING
1. Confirm board affiliation wording (MP Board / CBSE) with management.
2. Facilities (science lab, sports, art & music, transport, CCTV, etc.) were added as typical school facilities;
   delete any card that the school does not actually have (edit index.html / facilities.html).
3. Admission form opens WhatsApp; it does not store data.

EXAM FEATURES (new)
- exams.html: live "Today's paper" card, Half Yearly time table, Entry Card generator (name + roll no + DOB), Print / Save as PDF.
- Banner under the header + popup on first visit show today's paper automatically (by date, India time).
- To change the time table: edit ONLY assets/exam-data.js (dates + subjects), then re-upload.
- Test any date: add ?date=2026-12-21 to the page URL, e.g. index.html?date=2026-12-21
- Entry card is made in the browser from typed details. It does not verify students against a list.
