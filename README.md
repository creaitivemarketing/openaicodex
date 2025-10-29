# NovaForge Creative Intelligence Platform

A full-stack concept platform for a Gen AI creative agency specializing in assistants, automations,
and no-code LLM training for small to medium businesses. The repository contains a lightweight Node.js
API along with a static front-end experience that consumes the agency catalog.

## Project Structure

```
./backend   - Node.js HTTP server that exposes catalog and contact endpoints
./frontend  - Static site (HTML, CSS, JavaScript) that renders the agency experience
```

## Backend

The backend uses the native Node.js `http` module to avoid third-party dependencies while still
providing a REST-style interface.

### Available Endpoints

- `GET /api/packages` – Beginner, intermediate, and advanced training/build packages.
- `GET /api/services` – Core agency capabilities for assistants, automations, research agents, and SEO.
- `GET /api/playbooks` – Preconfigured workflow accelerators.
- `GET /api/faqs` – Answers to common adoption questions.
- `POST /api/contact` – Accepts `{ name, email, message, company }` to simulate a roadmap request.

### Run the API server

```bash
cd backend
node src/server.js
```

### Run backend tests

```bash
cd backend
npm test
```

## Frontend

The front-end lives in `frontend/public/index.html` and consumes the API server at
`http://localhost:4000`. The JavaScript bundle handles data fetching, renders sections, and
submits the contact form.

To preview locally, serve the `frontend/public` directory with any static file server
(e.g., `python -m http.server 5173` from the `frontend/public` folder) while the backend is running.

## Development Notes

- No external dependencies are required, making the project easy to run in restricted environments.
- Update `API_BASE_URL` in `frontend/src/app.js` if deploying the backend under a different host or port.
- The design language leans into a neon, futuristic brand suitable for an AI innovation agency.
