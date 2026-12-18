# RGW Global – Property Website

Website for RGW Global (https://rgw-global.com), built with Angular 18 and server-side rendering (SSR).

## Run locally

```
npm install
npm start          # dev server at http://localhost:4200
```

## Production build

```
npm run build
npm run serve:ssr:rgw-global   # http://localhost:4000
```

The static site is in `dist/rgw-global/browser`. When hosting it as static files, the server
must return `index.html` for every route (`/about-us`, `/teams/...`, etc.).

## Project layout

- `src/app/site/home` – home page
- `src/app/site/about-us` – shared page for `/about-us`, `/services`, `/teams`, `/contact`, `/blog`,
  `/faq`, `/guide`, `/help-center`, `/privacy-policy`, `/terms-of-service`, `/trust-safety`
- `src/app/DetailPage` – detail pages: `/departments/:id`, `/blog/:id`, `/teams/:id` (doctor-detail)
- `src/app/common` – header, footer, inner banner
- `src/mainstyle.css` – main site stylesheet
- `public/` – images and favicon

Forms (contact, home page, appointment popup) send to sales@rgw-global.com via FormSubmit.

## History

The source was restored on 2026-12-18 from the live production build after the original files
were corrupted.
