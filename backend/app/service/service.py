from pathlib import Path
import joblib
import pandas as pd
from sklearn.pipeline import Pipeline
from sqlalchemy.ext.asyncio import AsyncSession

from app.schema.schema import InputData, PredictionResponse
from app.model.model import DisasterResponse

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

            # Persist the request and prediction to the database
            if self.db is not None:
                  saved = await self._save_prediction(data_dict, prediction_value)
                  return {
                        'predicted_response_time_hours': prediction_value,
                        'stored_row': saved,
                        'stored_row_tuple': tuple(saved.values()),
                  }

            return {'predicted_response_time_hours': prediction_value}

      async def _save_prediction(self, data_dict: dict, prediction_value: float) -> dict[str, object]:
            disaster_type = data_dict.get('disaster_type', '').strip().lower()
            type_flags = {
                  'earthquake': False,
                  'extreme heat': False,
                  'flood': False,
                  'hurricane': False,
                  'landslide': False,
                  'storm surge': False,
                  'tornado': False,
                  'volcanic eruption': False,
                  'wildfire': False,
            }
            if disaster_type in type_flags:
                  type_flags[disaster_type] = True

            record = DisasterResponse(
                  disaster_name=data_dict.get('disaster_type', ''),
                  country=data_dict.get('country', ''),
                  severity_index=float(data_dict.get('severity_index', 0)),
                  casualties=int(data_dict.get('casualties', 0)),
                  economic_loss_usd=float(data_dict.get('economic_loss_usd', 0.0)),
                  aid_amount_usd=float(data_dict.get('aid_amount_usd', 0.0)),
                  response_time_hours=float(data_dict.get('response_time_hours', 0.0)),
                  response_efficiency_score=prediction_value,
                  recovery_days=int(data_dict.get('recovery_days', 0)),
                  latitude=float(data_dict.get('latitude', 0.0)),
                  longitude=float(data_dict.get('longitude', 0.0)),
                  disaster_type_earthquake=type_flags['earthquake'],
                  disaster_type_extreme_heat=type_flags['extreme heat'],
                  disaster_type_flood=type_flags['flood'],
                  disaster_type_hurricane=type_flags['hurricane'],
                  disaster_type_landslide=type_flags['landslide'],
                  disaster_type_storm_surge=type_flags['storm surge'],
                  disaster_type_tornado=type_flags['tornado'],
                  disaster_type_volcanic_eruption=type_flags['volcanic eruption'],
                  disaster_type_wildfire=type_flags['wildfire'],
            )
            self.db.add(record)
            await self.db.flush()
            await self.db.refresh(record)
            return {
                  'id': record.id,
                  'country': record.country,
                  'disaster_name': record.disaster_name,
                  'severity_index': record.severity_index,
                  'casualties': record.casualties,
                  'economic_loss_usd': record.economic_loss_usd,
                  'aid_amount_usd': record.aid_amount_usd,
                  'response_time_hours': record.response_time_hours,
                  'response_efficiency_score': record.response_efficiency_score,
                  'recovery_days': record.recovery_days,
                  'latitude': record.latitude,
                  'longitude': record.longitude,
                  'disaster_type_earthquake': record.disaster_type_earthquake,
                  'disaster_type_extreme_heat': record.disaster_type_extreme_heat,
                  'disaster_type_flood': record.disaster_type_flood,
                  'disaster_type_hurricane': record.disaster_type_hurricane,
                  'disaster_type_landslide': record.disaster_type_landslide,
                  'disaster_type_storm_surge': record.disaster_type_storm_surge,
                  'disaster_type_tornado': record.disaster_type_tornado,
                  'disaster_type_volcanic_eruption': record.disaster_type_volcanic_eruption,
                  'disaster_type_wildfire': record.disaster_type_wildfire,
            }

      