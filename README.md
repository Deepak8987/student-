# Employee Attendance Management System

A small Node.js, Express, and MongoDB API for employee attendance. Users can register and log in with JWT, check in and out, and view attendance. Admins can view daily and monthly reports.

## Team contributions

| Member | Roll number | Work listed in the submitted README |
|---|---:|---|
| Awanish Singh | 2402305022 | Project setup, user model, registration and login with JWT, authentication middleware |
| Sajal Agarwal | 2402305087 | Attendance model, check-in, check-out, attendance history |
| Deepak Sharma | 2402305028 | Admin and report APIs, Postman collection, Render deployment |

## Run locally

1. Run `npm install`.
2. Copy `.env.example` to `.env`.
3. Add your MongoDB URL to `MONGO_URI` and a long random value to `JWT_SECRET`.
4. Run `npm run dev`.

The API uses port 5000 by default.

## Routes

| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Signed-in user |
| POST | `/api/attendance/check-in` | Signed-in user |
| POST | `/api/attendance/check-out` | Signed-in user |
| GET | `/api/attendance/my?month=YYYY-MM` | Signed-in user |
| GET | `/api/attendance/today` | Signed-in user |
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Admin |
| GET | `/api/reports/monthly?month=YYYY-MM` | Admin |

Send the JWT as `Authorization: Bearer <token>`. For this classroom demo, registration accepts `"role": "admin"` for trying the report routes.

## Postman and Render

Import `postman_collection.json` to try the main routes. The collection is included, but no run results were supplied.

The Render service needs `MONGO_URI` and `JWT_SECRET` in its Environment settings. The current deployment failed because `MONGO_URI` was missing. See `DEPLOYMENT.md` to fix it. The public service URL is not live yet.

GitHub: https://github.com/Deepak8987/student-
