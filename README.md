# webdev-server — Kambaz API

Express + Mongoose HTTP API for the [Kambaz client](https://github.com/mrmirror662/barath-webdev), including the Quizzes final project.

## Run

```bash
npm install
echo "DATABASE_CONNECTION_STRING=mongodb://127.0.0.1:27017/kambaz" > .env
npm run dev     # nodemon on http://localhost:4000
npm start       # production (tsx index.ts)
```

Environment variables: `DATABASE_CONNECTION_STRING`, `CLIENT_URL`, `SERVER_URL`, `SERVER_ENV`, `SESSION_SECRET`. The seed JSON for Atlas is in `Kambaz/Database/`.

## Main routes

| Area | Routes |
|---|---|
| Users | `POST /api/users/signup`, `POST /api/users/signin`, `POST /api/users/signout`, `GET /api/users/profile`, `GET/POST /api/users`, `GET/PUT/DELETE /api/users/:userId` |
| Courses | `GET/POST /api/courses`, `GET/PUT/DELETE /api/courses/:courseId`, `GET /api/users/:userId/courses` |
| Enrollments | `POST/DELETE /api/users/:uid/courses/:cid`, `GET /api/courses/:cid/users` |
| Modules | `GET/POST /api/courses/:courseId/modules`, `PUT/DELETE /api/modules/:moduleId` |
| Assignments | `GET/POST /api/courses/:courseId/assignments`, `PUT/DELETE /api/assignments/:assignmentId` |
| Quizzes | `GET/POST /api/courses/:courseId/quizzes`, `GET/PUT/DELETE /api/quizzes/:quizId` |
| Attempts | `GET/POST /api/quizzes/:quizId/attempts/:userId`, `GET /api/courses/:courseId/quizzes/attempts/:userId` |
| Labs | `/lab5/*`, `/lab6/status`, `/lab6/todos` |

Quiz attempts are graded on the server (`Kambaz/Quizzes/grade.ts`); a submission is rejected once the quiz's allowed attempts are used.
