# Disaster Response Predictor

A full-stack disaster response assessment app built with:
- **Frontend:** React + TypeScript + Vite
- **Backend:** FastAPI + SQLAlchemy + SQLite
- **ML prediction service:** `joblib`-based model artifacts loaded in `backend/app/service/service.py`

The app lets users complete a multi-step disaster form, sends that data to the backend, and displays a prediction dashboard with the calculated response prediction.

## Project structure

- `frontend/` — React + Vite app with a multi-step assessment form and live result dashboard.
- `backend/` — FastAPI backend exposing `/api/predict` and storing predictions in SQLite.
- `backend/app/service/` — model loader and prediction logic.
- `backend/app/schema/` — request and response validation models.
- `backend/app/repo/` — persistence logic and repository layer.
- `image/` — demo screenshots used for the README.

## Features

- Multi-step disaster assessment form
- Backend prediction endpoint: `POST /api/predict`
- Stored results saved to SQLite and returned in the response
- Dashboard view showing prediction and input details
- Demo images available in `image/`

## How it works

1. The user fills the disaster assessment form in the frontend.
2. The frontend sends the collected JSON payload to the backend prediction API.
3. The backend loads saved model artifacts (`model.pkl`, `scaler.pkl`, `columns.pkl`) and computes a prediction.
4. The backend stores the input and prediction to the SQLite database and returns the saved row.
5. The frontend dashboard displays the returned prediction and selected input metrics.

## Run locally

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r <(python -c "import tomllib; print('\n'.join([line.strip() for line in open('pyproject.toml') if line.strip().startswith('aiosqlite') or line.strip().startswith('fastapi') or line.strip().startswith('joblib') or line.strip().startswith('pandas') or line.strip().startswith('pydantic') or line.strip().startswith('scikit-learn') or line.strip().startswith('sqlalchemy')]))")
# Or install dependencies using poetry / pip directly from pyproject.toml
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

> If you use `pip`, install exactly the dependencies listed in `backend/pyproject.toml`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in the browser at `http://localhost:5173` and ensure the backend is available at `http://localhost:8000`.

## API endpoint

- `POST /api/predict`
  - Request body: JSON object with the disaster input fields
  - Response: `prediction` plus `stored_row`

## Demo

The following images illustrate the user flow and prediction result format:

- `image/1.png` — form input screen
- `image/2.png` — next form step or final form screen
- `image/result.png` — prediction result display format

### Demo image preview

![Form step 1](image/1.png)

![Form step 2](image/2.png)

![Prediction result](image/result.png)

## Notes

- The app uses CORS settings in `backend/app/main.py` to allow `http://localhost:5173` and related local origins.
- The backend `ModelService` aligns form data to the saved model feature set and scales numeric inputs before prediction.
- The dashboard component in `frontend/src/Dashboard.tsx` renders prediction data and stored row values.

## Contact

Update this README with any additional configuration or deployment instructions once you finalize your model artifacts and environment setup.
