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
  main.jsx                  entry point
  App.jsx                   routes (every page but Home is wrapped in RequireAuth)
  styles/style.css          stylesheet
  pages/                    one component per route; each composes the components below
    Home.jsx                landing page (was index.html)
    Environments.jsx        two-step environment -> animal flow (was twoStep.html + read.js)
    LearnMore.jsx           background reading (was static.html)
    Contact.jsx             contact form (was contactUs.html + write.js)
  components/
    common/                 reusable building blocks
      ContentSection.jsx    "content-box" section with optional heading
      CaptionedImage.jsx    <figure> with image + caption
      Modal.jsx             <dialog> wrapper (backdrop click / Esc to close)
      MessageDialog.jsx     modal with a message and a row of buttons
      RichText.jsx          renders Firestore text that contains HTML
      SectionBar.jsx        SectionBar / SubSectionBar / ExploreBar dividers
    layout/                 page shell
      Layout.jsx            <title>, header, <main>, footer
      Nav.jsx               nav bar (uses MenuToggle, NavPageLinks, AuthButton)
      MenuToggle.jsx        mobile hamburger button
      NavPageLinks.jsx      links to the members-only pages
      Hero.jsx              banner image + page title
      Footer.jsx            copyright + password help button/dialog
      ScrollToTop.jsx       scroll to top on route change
    auth/
      RequireAuth.jsx       "Authenticating..." screen + redirect for protected pages
      AuthButton.jsx        Login / Logout button
      SignInPromptDialog.jsx  "sign in to continue" dialog on the home page
      PasswordHelpDialog.jsx  links to Google's password reset/change pages
    home/                   LightPollutionStats, StatCard, WildlifeImpact, WhyLightsOut,
                            ExploreCards, ExploreCard
    environments/           SelectionGallery, GalleryCard, EnvironmentPicker, AnimalPicker,
                            LoadingImage
    animal/                 AnimalProfile -> AnimalPhoto, LightEffect, AnimalInfo
                            (QuickFacts, AnimalDescription, RangeMap)
    learn-more/             WhatIsAlan, BortleScale, DarkSkyMovement, DarkSkyCard,
                            ResponsibleLighting, PrincipleCard
    contact/                ContactForm, FormField
  hooks/
    useEnvironments.js      reads the Firestore `environments` collection
    useContactForm.js       contact form state + saving to Firestore
    useAuthActions.js       useGoogleSignIn / useSignOut
  context/
    AuthContext.jsx         current user + "auth ready" state
    ErrorDialogContext.jsx  app-wide error dialog
  data/                     static content: environment cards, explore cards,
                            lighting principles, password help text
  lib/
    firebase.js             Firebase init + Google sign-in/out helpers
    asset.js                resolves public/ paths against Vite's base URL
firebase.json, firestore.rules, firestore.indexes.json, .firebaserc   unchanged Firebase config
```

Note: card N on the Environments page opens the Nth document in the `environments` collection,
same as before, so the document order in Firestore must stay Urban, Desert, Forest, Coastal.
