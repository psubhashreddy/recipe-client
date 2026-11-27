# Recipe Client

A Vue 3 recipe application that consumes a REST API and provides recipe and
food-type fields in Bootstrap 5-styled forms.

## Technology

- Vue 3
- Vue Router 4
- Vite 8
- Axios
- Bootstrap 5
- ESLint 10

## Prerequisites

- Node.js
- npm
- A recipe REST API running locally or remotely

## Installation

```bash
npm install
```

## Configuration

Set the recipe API base URL with the `VITE_RECIPE_API_URL` environment variable.
The default is `http://localhost:8090`.

Create a local `.env` file if needed:

```dotenv
VITE_RECIPE_API_URL=http://localhost:8090
```

The API client sends requests to:

```text
${VITE_RECIPE_API_URL}/api/recipe
```

## Development

Start the Vite development server:

```bash
npm run serve
```

The application runs on `http://localhost:8081` by default.

## Scripts

| Command | Description |
| --- | --- |
| `npm run serve` | Start the development server on port 8081 |
| `npm run build` | Create a production build in `dist/` |
| `npm run lint` | Lint JavaScript and Vue source files |

## API Operations

The service in `src/service/RecipeDataService.js` provides these operations:

| Operation | HTTP method | Endpoint |
| --- | --- | --- |
| List recipes | `GET` | `/api/recipe/list` |
| Get a recipe | `GET` | `/api/recipe/:id` |
| Add a recipe | `POST` | `/api/recipe/save` |
| Update a recipe | `PUT` | `/api/recipe/update` |
| Delete a recipe | `DELETE` | `/api/recipe/delete/:id` |

API requests have a 10-second timeout. IDs are URL-encoded before they are
included in request paths.

## Application Routes

| Path | Purpose |
| --- | --- |
| `/api/recipe/list` | Recipe list |
| `/:id` | Recipe route |
| `/save` | Save route |
| `/update` | Update route |
| `/delete/:id` | Delete route |
