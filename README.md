# Travlr Getaways | Full-stack travel application

A MEAN-stack application for browsing travel packages and managing trip listings through an authenticated administration interface. Developed as a computer science full-stack project at SNHU.

## Features

- Customer-facing travel pages rendered with Express and Handlebars.
- Angular single-page admin interface with reusable trip cards and forms.
- REST API for reading, creating and updating trip records.
- MongoDB persistence via Mongoose schemas.
- Admin registration and login using JWT authentication; protected write operations.

## Architecture

```mermaid
flowchart LR
  Customer[Customer browser] --> Server[Express / Handlebars]
  Admin[Angular admin SPA] --> API[Express REST API]
  Server --> API
  API --> Models[Mongoose models]
  Models --> DB[(MongoDB)]
```

| Directory | Responsibility |
| --- | --- |
| `app_server/` | Server-rendered customer experience |
| `app_api/` | API routes, controllers, authentication and models |
| `app_admin/` | Angular client, services, models and components |
| `data/` | Development trip data |

## Local development

Use a supported Node.js version compatible with Angular 21 (Node 24 LTS is a suitable starting point), npm, and a local MongoDB instance. Treat this as a development application, not a production deployment.

1. Install backend dependencies with `npm ci` from the repository root.
2. Set `JWT_SECRET` to a unique, random development secret and, if necessary, `DB_HOST` to your local database host. Keep secrets out of Git.
3. Start MongoDB. To load the bundled sample trips into an empty, disposable development database only, run `node app_api/models/seed.js` (this clears existing trip records). Start the Express backend with `npm start`.
4. In a second terminal, run `cd app_admin`, `npm ci`, and `npm start` to launch the Angular client.
5. Open the local URLs printed by the development servers. The Express default is typically port 3000 and Angular port 4200.

## Validation

The original project was manually tested using the browser and Postman: trip list and detail GET requests, POST and PUT operations, registration/login, and JWT-protected endpoints. The Angular package also provides `npm test` and `npm run build` scripts. A fresh build and end-to-end test against a local database should be run before deployment.

## Engineering takeaways

- Migrated static HTML and JSON data to a database-backed application.
- Separated presentation, business logic, API and data access.
- Built a reusable admin UI and tested authentication-aware data flows.

## Project context

Academic portfolio project. No production customer data or deployment credentials should be used in this repository. Course-provided starter files and assets remain subject to their original terms.
