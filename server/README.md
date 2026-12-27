# GymLog

GymLog lets you record, search, edit and delete weight training entries.

Team: Sanzhar Karaulov (@unsaiddream, lead), Nurzamin (@Nurzamin), Serik Nurassyl (@nurass965).

## Run locally

Tested with Node.js 26.8.2 and npm 11.19.1. From the repository root:

```sh
cd server
npm ci
npm run dev
```

Open http://localhost:3000. Development mode restarts on file changes.
Use `PORT=3001 npm run dev` to change the port, or `npm start` to run without watching.
Run `node --test` inside server/ to check the API in a separate process.
Workouts are kept in memory and reset to sample data on each restart.

## API

Send JSON with Content-Type application/json. POST and PUT both require a complete
workout with a nonblank exercise name, nonnegative numeric weight in kg, positive
integer sets and reps, and a valid YYYY-MM-DD date. The server assigns the ID.

```json
{"exercise":"Bench Press","weight":80,"sets":4,"reps":10,"date":"2026-12-27"}
```

| Method | Path | Body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | /api/workouts?search=bench | None | 200 list | 400, 500 |
| GET | /api/workouts/:id | None | 200 workout | 400, 404, 500 |
| POST | /api/workouts | Workout | 201 workout | 400, 500 |
| PUT | /api/workouts/:id | Workout | 200 workout | 400, 404, 500 |
| DELETE | /api/workouts/:id | None | 204 empty | 400, 404, 500 |

Omit search to list all workouts. Search matches part of the exercise name ignoring case.
IDs must be positive integers. Invalid input returns 400, unknown routes or missing
workouts return 404, and unexpected server errors return 500.

### Example on a fresh server

```sh
curl http://localhost:3000/api/workouts/1
```

```json
{"id":1,"exercise":"Bench Press","weight":80,"sets":4,"reps":10,"date":"2026-12-27"}
```

## Layout

- client/ contains the HTML, CSS and browser JavaScript.
- server/ contains the npm configuration and lockfile.
- server/src/ configures Express in app.js and starts listening in server.js.
- server/src/routes/ maps HTTP methods and paths to handlers.
- server/src/controllers/ translates requests into model calls and HTTP responses.
- server/src/models/ stores workouts and implements search and CRUD operations.
- server/src/middleware/ validates input, logs requests and handles errors.
- server/test/ checks the client entry point and API over HTTP.
