# ScholarHub — The Common App for scholarships

A scholarship database & application platform inspired by the Common Application. Build a single, comprehensive student profile and reuse it to apply to every scholarship that fits.

## Features

- **Common App profile** with 9 sections: Profile, Contact, Family, Education, Testing, Activities (up to 10), Honors, Writing (with personal essay + 650-word counter), and Courses & Grades.
- **Scholarship database** with search, sort, and filter (level, amount, tag).
- **Per-scholarship applications** with auto-fill from your profile, scholarship-specific essay prompts, recommender + FERPA waiver, and a multi-step submit flow.
- **Application tracker** showing in-progress and submitted applications.
- **Auto-save** to local storage — your data stays in the browser.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · React Router.

## Develop

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Notes

This is a demo. There is no backend; sign-in is local-only and your profile/applications live in `localStorage`.
