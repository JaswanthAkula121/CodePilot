# CodePilot

CodePilot is a coding interview practice tracker. Create an account, save a problem,
change its status, and see your progress on the dashboard. Practice and Dashboard
use PostgreSQL; the other sections are previews using sample data.

## Run locally

Use Node.js 24 and a PostgreSQL database.

1. Copy `server/.env.example` to `server/.env`. Set `DATABASE_URL` for your database
   and generate a fresh `JWT_SECRET` with
   `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
   Keep the real file private. Use a project-specific database and credential.
2. In `server/`, run `npm ci`, `npx prisma migrate deploy`, and `npm run dev`.
3. In the repository root, run `npm ci` and `npm run dev`. Open
   `http://localhost:5173`, then choose **Practice** to register or sign in.

To deploy, set the API's `DATABASE_URL`, `JWT_SECRET`, and `FRONTEND_ORIGIN`
(the frontend's exact URL origin). Run the checked-in migrations against the
intended database before starting the API. Build the server with `npm run build`
and start it with `npm start` from `server/`. On the frontend, set
`VITE_API_URL` to the public API base including `/api` before building and
configure the static host to serve `index.html` for frontend routes like
`/practice`. The API's `/api/health` checks the database connection used by the app.

## Checks

- Repository root: `npm run build` and `npm run lint`.
- `server/`: `npm run build` to generate Prisma and compile the API.
- With the API pointing at a disposable local database, run
  `npm run test:smoke` with `SMOKE_DISPOSABLE_DB=yes` in the environment. It
  creates a test account, signs in, saves and updates a problem, checks the
  dashboard, and deletes the test problem. Set `SMOKE_API_URL` if you changed
  the local API port. Do not run the smoke test against live data.

## Credentials

If you previously used values from the old tracked `server/.env`, rotate those
database credentials and the JWT signing secret before deploying. Rotating the
JWT secret signs users out. Removing a file from the current branch does not
remove it from earlier Git commits.
