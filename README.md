# DungeonCrawlerApp

Run the app from the repository root. One Node process serves the React page and the Express API. PostgreSQL runs separately on your computer during development and as a Heroku Postgres add-on after deployment.

## 1. Install the starter

Use [Node.js 24 LTS](https://nodejs.org/en/download) and [PostgreSQL for Windows](https://www.postgresql.org/download/windows/). Extract the starter into the existing repository so that `server.js`, `package.json` and the four folders sit together. Keep the existing Git history and remotes.

In VS Code, open a PowerShell terminal at the root of the repository.

```powershell
git remote -v
node --version
npm --version
npm ci
```

The root package already lists the dependencies. `npm ci` installs the versions recorded in `package-lock.json`. Keep the lockfile in Git. There is no need to run a second project generator inside `frontend`.

You can now remove the four original `deleteMe.txt` files if they still contain only placeholder text. The file in `src/sounds` keeps the empty sounds folder in Git until you add audio.

## 2. Set up local PostgreSQL once

Open **SQL Shell (psql)** from the Windows Start menu. Connect to the local server as the administrator you set up during installation. The usual database and username are both `postgres`, and the usual port is `5432`. If psql is on your PATH, you can open the same session from PowerShell with `psql -h 127.0.0.1 -U postgres -d postgres`.

Run each line at the psql prompt. Wait for both password prompts before continuing to the database command. Choose a new local password for the app.

```text
CREATE ROLE dungeon_app LOGIN;
\password dungeon_app
CREATE DATABASE dungeon_crawler OWNER dungeon_app;
\q
```

Back in PowerShell, create your local settings file once. If you already have a `.env`, merge the settings manually to preserve your existing values.

```powershell
Copy-Item .env.example .env
git check-ignore .env
```

The last command should print `.env`. Open that file in VS Code and set `PGPASSWORD` to the password you just chose for `dungeon_app`. Update `PGPORT` if your installer used another port. Keep your credentials out of Git and out of the frontend.

## 3. Start and verify

```powershell
npm run dev
```

Open [the app](http://127.0.0.1:3000). Look for **API online · PostgreSQL connected**. The **Check again** button sends a fresh request. Stop the server with Ctrl+C.

The browser calls [GET /api/health](http://127.0.0.1:3000/api/health). Express asks PostgreSQL to execute `SELECT 1`. The database can be empty for this test.

| What you see | What to check |
| --- | --- |
| API online · PostgreSQL connected | All four parts of the stack handled the request. |
| API online · PostgreSQL unavailable | Check the PostgreSQL service, port, database name and login. The terminal prints the error code. Restart Node after changing `.env`. |
| Could not reach the API | Check the terminal and open the API URL directly. |
| EADDRINUSE | Stop the other server or run `$env:PORT = "3001"` before starting. Open port 3001. |

## Where the code goes

| File or folder | Responsibility |
| --- | --- |
| `server.js` | Starts the HTTP server and attaches Vite during development or the built files in production. |
| `package.json` | Defines the root commands, Node version and npm dependencies. |
| `backend/app.js` | Handles Express requests. Add server-side rules and future routes under `backend/`. |
| `database/db.js` | Owns the connection pool and SQL queries. Put future migrations and seed scripts under `database/`. |
| `frontend/main.tsx` | Mounts React in the browser. |
| `frontend/App.tsx` | Renders the page and requests the API. Add components and UI state under `frontend/`. |
| `frontend/vite.config.ts` | Points Vite at the root asset folder. |
| `src/images/` and `src/sounds/` | Contain public game assets. For example, `src/images/gate.svg` loads at `/images/gate.svg`. |

Vite copies the contents of `src/` into `frontend/dist/` during a build. Keep **only public assets** in `src/`. The server code, SQL and private settings stay outside that folder. The React page uses relative API URLs, so the same code works on your computer and on Heroku.

## 4. Check the production build

After stopping the development server, run these from the root.

```powershell
npm run build
npm start
```

Open the same URL again. The build type-checks the TypeScript files and creates `frontend/dist/`. Express now serves that output. If you edit React while using this mode, rebuild to see your changes. Use `npm run dev` for everyday work.

## 5. Commit and push to GitHub

Stop the server. Review the staged files before committing. Your local `.env`, `node_modules/` and `frontend/dist/` should be absent. The example settings and lockfile should be present.

```powershell
git add -A
git diff --cached --name-status
```

If everything looks right, run the following on your existing main branch.

```powershell
git commit -m "Initialize DungeonCrawlerApp with React, Express and PostgreSQL"
git push origin main
```

## 6. Deploy when ready

Use the [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli). A web dyno and a database can incur separate charges. Review [current pricing](https://www.heroku.com/pricing/) before provisioning. Give this project its own Heroku app to keep it separate from any previous deployment.

For a new app, these commands create a Heroku remote and show its add-ons.

```powershell
heroku login
heroku create --stack heroku-26
git remote -v
heroku addons
```

If you already created a Heroku app for DungeonCrawlerApp, skip the create command. Run `heroku git:remote -a YOUR-APP-NAME` with its actual name and check `git remote -v`. Confirm that `origin` points at the DungeonCrawlerApp GitHub repository and `heroku` at the intended new app.

Only if it needs a database and you accept the plan cost, create one paid Essential-0 database.

```powershell
heroku addons:create heroku-postgresql:essential-0
heroku pg:wait
```

Heroku sets `DATABASE_URL` for the primary database. The app connects using TLS and system certificates. The local database stays on your PC. A new Heroku database starts empty, so future schema changes will need migrations.

Deploy the committed branch.

```powershell
git push heroku main
heroku open
```

Check for the same connection message. Heroku detects Node from the root `package.json`, runs the build and uses the start script for the web process. The server listens on Heroku's `PORT`. This setup needs no static buildpack, `project.toml` or `Procfile`.

For later releases, review and commit your changes, then run `git push origin main` and `git push heroku main`. The two remotes are independent. For deployment errors, run `heroku ps` and `heroku logs --tail`. Keep database URLs and credentials private.

### References

- [Heroku Node.js behavior](https://devcenter.heroku.com/articles/nodejs-behavior-in-heroku)
- [Deploying with Git](https://devcenter.heroku.com/articles/git)
- [Provisioning Heroku Postgres](https://devcenter.heroku.com/articles/provisioning-heroku-postgres)
- [Connecting to Heroku Postgres](https://devcenter.heroku.com/articles/connecting-heroku-postgres)
- [node-postgres connection settings](https://node-postgres.com/features/connecting)
- [Vite public assets](https://vite.dev/config/shared-options.html#publicdir)
