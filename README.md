# TaskFlow SaaS

Built with Agent Bera on BERAHOST from the prompt:

> Bera, build a production-ready SaaS application called TaskFlow, a project and task management platform.

Features:

- User registration and login.
- Dashboard with project statistics.
- Create, edit and delete projects.
- Create and assign tasks.
- Task status management.
- Due dates and priorities.
- Search and filtering.
- User profile and settings.
- Responsive mobile-first interface.

Technical requirements:

- Use an appropriate modern frontend framework.
- Build a secure backend.
- Use PostgreSQL for persistent storage.
- Implement authentication and protected routes.
- Add input validation and proper error handling.
- Use environment variables for secrets.

Execution:

1. Inspect the available environment.
2. Build the complete application.
3. Configure the database.
4. Implement and connect all frontend and backend functionality.
5. Run installation and build commands.
6. Run tests and fix failures.
7. Create a private GitHub repository named "taskflow-saas".
8. Push the complete source code.
9. Deploy to BeraHost.
10. Verify the production application.

Deliver the GitHub URL, live URL, deployment status, test results, screenshot and outstanding issues.

Do not use fake authentication, mock database operations or nonfunctional buttons. Report blockers honestly.

## API

- `GET /api/health`
- `GET /api/users`
- `GET /api/users/1`
- `POST /api/users`
- `PUT /api/users/1`
- `DELETE /api/users/1`
- `GET /api/projects`
- `GET /api/projects/1`
- `POST /api/projects`
- `PUT /api/projects/1`
- `DELETE /api/projects/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
