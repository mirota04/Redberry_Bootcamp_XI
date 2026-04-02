# Redberry Bootcamp XI

Next.js frontend using the **Pages Router**: each file under `pages/` maps to a URL (except special files like `_app` and `_document`).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint

## Routes

| File | URL |
|------|-----|
| `pages/index.tsx` | `/` |
| `pages/about.tsx` | `/about` |
| `pages/api/hello.ts` | `/api/hello` |

Shared chrome (header, nav) lives in `components/Layout.tsx` and is applied globally from `pages/_app.tsx`.
