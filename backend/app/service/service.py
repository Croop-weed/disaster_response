from pathlib import Path
import joblib
import pandas as pd
from sqlalchemy.ext.asyncio import AsyncSession

from app.schema.schema import InputData, PredictionResponse
from app.repo.repo import DisasterResponseRepository

# 1. This points directly to .../app/service/
BASE_DIR = Path(__file__).resolve().parent

# 2. Load the artifacts directly from the same folder
_ENCODED_COLUMNS = joblib.load(BASE_DIR / "columns.pkl")
_MODEL = joblib.load(BASE_DIR / "model.pkl")
_SCALER = joblib.load(BASE_DIR / "scaler.pkl")


class ModelService:

      def __init__(self, model=_MODEL, scaler=_SCALER, columns=_ENCODED_COLUMNS, db: AsyncSession = None):
            self.model = model
            self.scaler = scaler
            self.encoded_columns = list(columns)
            self.db = db
            
      async def predict(self, data: InputData):
          
            data_dict = data.model_dump()
            if "_" in data_dict.get("disaster_type", ""):
                  data_dict["disaster_type"] = data_dict["disaster_type"].replace("_", " ")

            input_df = pd.DataFrame([data_dict])
            original_categorical_col = 'disaster_type'
            
            #Run one-hot encoding
            input_encoded = pd.get_dummies(input_df, columns=[original_categorical_col], drop_first=True)
            
            input_encoded.columns = [col.replace("_", " ") if col.startswith("disaster type") else col for col in input_encoded.columns]

            #Align columns flawlessly with the blueprint
            missing_cols = set(self.encoded_columns) - set(input_encoded.columns)
            for c in missing_cols:
                  input_encoded[c] = 0

            input_final = input_encoded[self.encoded_columns].copy()
       
            numeric_cols = list(self.scaler.feature_names_in_) if hasattr(self.scaler, "feature_names_in_") else [
                  "severity_index",
                  "casualties",
                  "economic_loss_usd",
                  "response_time_hours",
                  "aid_amount_usd",
                  "recovery_days",
                  "latitude",
                  "longitude",
            ]
            categorical_cols = [c for c in input_final.columns if c not in numeric_cols]
            if hasattr(self.scaler, "transform"):
                  scaled_numeric = self.scaler.transform(input_final[numeric_cols])
                  input_scaled = pd.DataFrame(
                        scaled_numeric,
                        columns=numeric_cols,
                        index=input_final.index,
                  )
                  input_scaled[categorical_cols] = input_final[categorical_cols].astype(int)
            else:
                  input_scaled = input_final
            
            prediction = self.model.predict(input_scaled)[0]
            prediction_value = float(prediction)

            if self.db is not None:
                  repository = DisasterResponseRepository(self.db)
                  saved = await repository.create_disaster_response(data_dict, prediction_value)
                  return {
                        'prediction': prediction_value,
                        'stored_row': saved,
                  }

            return {'prediction': prediction_value, 'stored_row': None}

      