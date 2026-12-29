# Distracted Dining website

Distracted dining contains the code for the website that gives the awareness of usage of mobile phones while eating.

Plain HTML, CSS and JavaScript, hosted on Google Firebase's free plan (Spark).

- `public/` is the finished website. This is what gets uploaded.
- `src/` holds the page text and layout. After a change, run `python3 src/build.py`.
- `public/js/survey-questions.js` holds every survey question.
- `firestore.rules` decides who can read and write the survey answers.

The site uses the Firebase project `distracted-dining`. The practice copy made by `python3 src/build.py --preview` never touches it.

## Going live

1. At console.firebase.google.com, create a project and stay on the free Spark plan.
2. Create a Firestore database in production mode, in location `asia-south1` (Mumbai). The location cannot be changed later.
3. Under Authentication, turn on Google sign-in.
4. In Firestore, make a collection called `researchers`. For each team member, add a document whose ID is their Google email address, in small letters. The document can be empty.
5. Under Project settings, add a Web app and copy its values into `public/js/firebase-config.js`.
6. Under App Check, register the web app with reCAPTCHA Enterprise and put the site key in `appCheckKey`. Turn on enforcement for Firestore after a test answer has gone through.
7. Type the contact email into `public/js/contact-email.js` (no build needed). Fill in `COLLEGE`, `CONTACT` and `APPROVAL` at the top of `src/parts.py`, run the build, and set `approved` to `true` in `public/js/survey-questions.js`.
8. Run `npx firebase-tools login` and `npx firebase-tools deploy`.
9. Open `/research.html`, sign in, and open the survey when the study team is ready. The button stays off until the `approved` is set to `true` in `survey-questions.js`, which you do after step 7.

## Tests

Run `npm install --legacy-peer-deps` first. The tests need Java and Playwright.

- `node test/summary.test.cjs` checks the totals and privacy rules.
- `npx firebase emulators:exec --project demo-dining --only firestore,auth "node test/rules.test.mjs"` checks database access.

## Licence

The code is under the Apache License 2.0 (see `LICENSE`). The Firebase files in `public/vendor/` are Google's, under the same licence. The Figtree and Gabarito fonts are under the SIL Open Font License 1.1.
