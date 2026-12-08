# FlavourMind

FlavourMind is a recipe discovery and pantry-management project. Its backend stores ingredients and provides recipe recommendation endpoints that forward ingredient or leftover-food requests to a separate machine-learning service.

## Features

- Create, list, and delete pantry ingredients.
- Validate ingredient names, quantities, units, and expiry dates with a MongoDB schema.
- Request recipe recommendations from available ingredients.
- Request recipe ideas based on leftovers.
- Use recipe-instruction scripts to update CSV data for Pulihora and selected pappu recipes.

## Technology

- **Backend:** Node.js, Express, Mongoose, MongoDB
- **Frontend scaffold:** React and Vite
- **Recommendation service:** Flask service expected at `http://127.0.0.1:5001`

## Repository contents

- `backend/` — Express API, ingredient model, and API routes.
- `frontend/` — React/Vite project configuration.
- `add_recipe_instructions.py` and `add_pappu_instructions.py` — CSV instruction-update scripts.
- `launch.ps1` and `start-project.bat` — Windows development launchers.

The recommendation service and its `ml-service/` directory are not included in this repository. The frontend directory currently contains project configuration, but not the application screens. The launchers expect those services to exist locally.

## Run the backend

Requirements: Node.js 18 or later and a running MongoDB instance.

1. Install backend dependencies:

   ```sh
   cd backend
   npm install
   ```

2. Create `.env` in the `backend/` directory with your MongoDB connection string:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/flavourmind
   PORT=5000
   ```

3. Start the API:

   ```sh
   node server.js
   ```

The backend listens at `http://127.0.0.1:5000` by default. Keep `.env` local; it is excluded from Git.

## API

All ingredient endpoints are prefixed with `/api/ingredients`.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/ingredients` | List ingredients, newest first. |
| `POST` | `/api/ingredients` | Create an ingredient. |
| `DELETE` | `/api/ingredients/:id` | Delete an ingredient by MongoDB ID. |

Example ingredient request:

```json
{
  "name": "Tomato",
  "quantity": 4,
  "unit": "pieces",
  "expiryDate": "2026-12-20"
}
```

Recipe endpoints are prefixed with `/api/recipes` and require the Flask recommendation service:

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/recipes/recommend` | Recommend recipes from `ingredients`; optional `top_n` defaults to 5 and is capped at 50. |
| `POST` | `/api/recipes/recommend-leftovers` | Recommend recipes from a `leftovers` description; optional `top_n` defaults to 5 and is capped at 5. |

Example recommendation request:

```json
{
  "ingredients": ["tomato", "onion", "rice"],
  "top_n": 5
}
```

## Recipe instruction scripts

The Python scripts use pandas and expect CSV input files in a `data/` directory beside the scripts. The required CSV data is not included in this repository. Run a script only after providing its expected input file.
