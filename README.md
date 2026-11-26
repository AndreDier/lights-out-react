# Lights Out (Vite + React)

React/Vite version of the Lights Out project (originally `ardierc2.github.io/7`).

## Commands

```bash
npm install       # first time only
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve dist/ locally to check the build
```

## Deploying to GitHub Pages

`vite.config.js` uses `base: './'`, so the build uses relative paths and can live in any folder.
Copy the **contents** of `dist/` (`index.html`, `assets/`, `img/`) into the folder you want to
serve from (e.g. `/7`) and push.

Routing uses `HashRouter`, so pages are at `.../7/#/environments`, `#/learn-more`, `#/contact`.
This avoids 404s on refresh, since GitHub Pages can't rewrite URLs to `index.html`.

Make sure the domain you serve from (e.g. `ardierc2.github.io`, plus `localhost` for dev) is listed
under **Firebase Console → Authentication → Settings → Authorized domains**.

## Structure

```
public/img/                 static images (copied to dist/img as-is; Firestore image paths like
                            "img/Raccoon.jpg" resolve here)
src/
  main.jsx, App.jsx         entry + routes
  styles/style.css          original stylesheet, unchanged
  lib/firebase.js           Firebase init + Google sign-in/out helpers
  lib/useEnvironments.js    reads the Firestore `environments` collection
  lib/asset.js              resolves public/ paths against Vite's base URL
  context/AuthContext.jsx   current user + "auth ready" state
  context/ErrorDialogContext.jsx   app-wide error dialog
  components/
    Layout.jsx              header (nav + hero), footer, password dialog
    Nav.jsx                 nav bar, mobile menu, Login/Logout
    RequireAuth.jsx         "Authenticating..." screen + redirect for protected pages
    Modal.jsx               <dialog> wrapper (backdrop click / Esc to close)
    AnimalProfile.jsx       animal detail view
  pages/
    Home.jsx                (was index.html)
    Environments.jsx        (was twoStep.html + read.js)
    LearnMore.jsx           (was static.html)
    Contact.jsx             (was contactUs.html + write.js)
firebase.json, firestore.rules, firestore.indexes.json, .firebaserc   unchanged Firebase config
```

Note: card N on the Environments page opens the Nth document in the `environments` collection,
same as before, so the document order in Firestore must stay Urban, Desert, Forest, Coastal.
