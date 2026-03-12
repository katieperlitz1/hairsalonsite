# Content API (Vercel serverless)

- **GET** `/api/content` — returns the current site content JSON (no auth). If not configured or no row, returns `null`; the app falls back to default content.
- **PUT** `/api/content` — body `{ "pin": "...", "content": { ... } }`. Verifies `pin` against `ADMIN_PIN`, then upserts content.

## Environment (Vercel) – Firebase

Set these in your Vercel project settings:

- `FIREBASE_PROJECT_ID` — from your Firebase project settings
- `FIREBASE_CLIENT_EMAIL` — from the service account JSON
- `FIREBASE_PRIVATE_KEY` — from the service account JSON (paste the key and replace actual newlines with `\n`)
- `ADMIN_PIN` — PIN required to save (set this to the same value as `VITE_ADMIN_PIN` in your frontend `.env`)

## Firebase setup (Firestore)

1. Go to the Firebase console, create a **project** (or use an existing one).\n2. In **Build → Firestore Database**, create a Firestore database (in production or test mode as you prefer).\n3. In **Project settings → Service accounts**, click **Generate new private key** to download the service account JSON.\n4. From that JSON, copy:\n   - `project_id` → `FIREBASE_PROJECT_ID`\n   - `client_email` → `FIREBASE_CLIENT_EMAIL`\n   - `private_key` → `FIREBASE_PRIVATE_KEY` (replace real newlines with literal `\\n` when pasting into Vercel).\n5. Deploy to Vercel. The API will store a single Firestore document at `site/content` with a `content` field containing the full site content.\n6. The first time you Save from the edit panel, the document will be created automatically.

## Local dev

The Vite dev server does not run this API. `GET /api/content` will 404 and the app uses embedded default content. To test the API locally, use `vercel dev` or deploy to Vercel.
