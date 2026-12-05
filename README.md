# Employee Attendance Management System

A small attendance API built with Node.js, Express, MongoDB, and JWT. Employees can register, log in, check in, check out, and view their attendance. Admin users can view attendance reports.

## Team contributions

| Member | Roll number | Contribution listed in the submitted project files |
|---|---:|---|
| Awanish Singh | 2402305022 | Project setup, user model, registration and login with JWT, authentication middleware |
| Sajal Agarwal | 2402305087 | Attendance model, check-in, check-out, and attendance history |
| Deepak Sharma | 2402305028 | Admin and report APIs, Postman collection, Render deployment guide |

## Run the project

1. Install Node.js and MongoDB, or create a MongoDB Atlas database.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add your database URL and JWT secret.
4. Run `npm run dev` while working locally. Use `npm start` on Render.

The API runs at `http://localhost:5000` by default.

## Main API routes

| Method | Route | Who can use it |
|---|---|---|
| POST | `/api/auth/register` | Anyone |
| POST | `/api/auth/login` | Anyone |
| GET | `/api/auth/me` | Signed-in user |
| POST | `/api/attendance/check-in` | Signed-in user |
| POST | `/api/attendance/check-out` | Signed-in user |
| GET | `/api/attendance/my` | Signed-in user |
| GET | `/api/attendance/today` | Signed-in user |
| GET | `/api/reports/employees` | Admin |
| GET | `/api/reports/attendance` | Admin |
| GET | `/api/reports/daily` | Admin |
| GET | `/api/reports/monthly` | Admin |
| GET | `/api/reports/employee/:id` | Admin |

Send the JWT in the request header as `Authorization: Bearer <token>`. The attendance history and report routes accept date filters described in the Postman collection.

For this class project, registration accepts `"role": "admin"` to create an admin account for trying the report routes. Restrict admin account creation before using the project for real employee data.

## Postman

Import `postman_collection.json` into Postman. It contains requests for registration, login, attendance, reports, and a couple of access checks. The collection is included in the submitted files; no run results or screenshots were included.

## Links

- GitHub target provided by the team: https://github.com/Deepak8987/student-
- Render service: no live URL was included in the submitted files.

See `DEPLOYMENT.md` for the Render setup steps.
