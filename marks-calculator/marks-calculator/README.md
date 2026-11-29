# MarksMeter
Created by Avanish Maurya.

Score calculator for TCS iON / Digialm response sheets, with exam-wise marking for SSC, Railway and DSSSB TGT.

## Run it
1. Install Node.js 18.17 or newer
2. `npm install`
3. `npm start`
4. Open http://localhost:3000

Run tests with `npm test`. Use "Try a demo" on the page to see a sample report.

## Marking schemes
All schemes are in `public/exams.js`. They were taken from coaching-site summaries, not official notifications,
so verify each one before publishing the site. Section rules (qualifying sections, no negative marking)
depend on the section names printed in the response sheet.

## Put it online (so that "Paste link" works for everyone)
1. Create a GitHub repository and upload all files in this folder (not `node_modules`).
2. On render.com choose New > Web Service and connect the repository.
3. Build command `npm install`, start command `npm start`, environment variable `TRUST_PROXY=1`.
4. Open the address Render gives you and test with a real response sheet link.

## Limits
- Only the Digialm format is parsed. Other sites need a new parser in `parser.js` and an ALLOWED_HOSTS entry.
- UGC NET, GATE, CUET and JEE need the official answer key pasted in. These were tested only with made-up data.
- GATE marks assume the standard 65-question order.
- No normalisation, rank or percentile.
- "Save full report" downloads a self-contained HTML file with the whole analysis.
- The server does not store candidate data.
- Regenerate the demo sheet with `node test/sample.js`.
