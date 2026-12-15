import os
import json
import numpy as np
import pandas as pd
import joblib
from xgboost import XGBClassifier, XGBRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score

os.makedirs('models', exist_ok=True)
np.random.seed(42)

crops = [
    'Groundnut', 'Maize', 'Cotton', 'Tomato', 'Paddy', 
    'Ragi', 'Sugarcane', 'Wheat', 'Chilli', 'Onion', 
    'Soybean', 'Pulses'
]

soil_types = ['Loamy', 'Clay', 'Sandy', 'Black', 'Red loam', 'Alluvial']
water_levels = ['Low', 'Moderate', 'High', 'Irrigated']
seasons = ['Kharif', 'Rabi', 'Zaid', 'Whole Year']

crop_profiles = {
    'Groundnut': {'temp': (22, 32), 'rain': (400, 750), 'hum': (50, 70), 'ph': (6.0, 7.5), 'n': (20, 40), 'p': (40, 70), 'k': (20, 40), 'soils': ['Loamy', 'Sandy', 'Red loam'], 'water': ['Low', 'Moderate'], 'seasons': ['Kharif', 'Zaid'], 'risk_base': 0.22},
    'Maize': {'temp': (18, 30), 'rain': (500, 900), 'hum': (55, 75), 'ph': (5.8, 7.2), 'n': (60, 120), 'p': (40, 60), 'k': (30, 50), 'soils': ['Loamy', 'Black', 'Alluvial'], 'water': ['Moderate', 'High'], 'seasons': ['Kharif', 'Rabi'], 'risk_base': 0.28},
    'Cotton': {'temp': (21, 35), 'rain': (500, 1000), 'hum': (45, 65), 'ph': (6.5, 8.0), 'n': (80, 140), 'p': (30, 60), 'k': (40, 80), 'soils': ['Black', 'Alluvial'], 'water': ['Moderate', 'Irrigated'], 'seasons': ['Kharif'], 'risk_base': 0.42},
    'Tomato': {'temp': (18, 28), 'rain': (400, 800), 'hum': (60, 80), 'ph': (6.0, 7.0), 'n': (100, 160), 'p': (50, 90), 'k': (60, 100), 'soils': ['Loamy', 'Red loam'], 'water': ['Moderate', 'Irrigated'], 'seasons': ['Kharif', 'Rabi', 'Zaid'], 'risk_base': 0.48},
    'Paddy': {'temp': (20, 38), 'rain': (1000, 2500), 'hum': (70, 90), 'ph': (5.5, 7.0), 'n': (80, 150), 'p': (30, 60), 'k': (40, 80), 'soils': ['Clay', 'Alluvial', 'Loamy'], 'water': ['High', 'Irrigated'], 'seasons': ['Kharif', 'Whole Year'], 'risk_base': 0.25},
    'Ragi': {'temp': (15, 32), 'rain': (350, 700), 'hum': (40, 65), 'ph': (5.0, 7.5), 'n': (30, 60), 'p': (20, 40), 'k': (20, 35), 'soils': ['Red loam', 'Loamy', 'Sandy'], 'water': ['Low', 'Moderate'], 'seasons': ['Kharif', 'Rabi'], 'risk_base': 0.18},
    'Sugarcane': {'temp': (20, 35), 'rain': (1200, 2000), 'hum': (65, 85), 'ph': (6.0, 7.8), 'n': (150, 250), 'p': (60, 100), 'k': (80, 150), 'soils': ['Black', 'Loamy', 'Alluvial'], 'water': ['High', 'Irrigated'], 'seasons': ['Whole Year'], 'risk_base': 0.32},
    'Wheat': {'temp': (12, 25), 'rain': (300, 600), 'hum': (45, 65), 'ph': (6.0, 7.5), 'n': (80, 140), 'p': (40, 70), 'k': (30, 60), 'soils': ['Loamy', 'Alluvial', 'Clay'], 'water': ['Moderate', 'Irrigated'], 'seasons': ['Rabi'], 'risk_base': 0.24},
    'Chilli': {'temp': (20, 32), 'rain': (600, 1000), 'hum': (55, 75), 'ph': (6.0, 7.2), 'n': (90, 150), 'p': (40, 70), 'k': (50, 90), 'soils': ['Black', 'Loamy', 'Red loam'], 'water': ['Moderate', 'Irrigated'], 'seasons': ['Kharif', 'Rabi'], 'risk_base': 0.38},
    'Onion': {'temp': (15, 28), 'rain': (400, 750), 'hum': (50, 70), 'ph': (6.0, 7.5), 'n': (70, 120), 'p': (35, 65), 'k': (40, 80), 'soils': ['Loamy', 'Red loam', 'Alluvial'], 'water': ['Moderate'], 'seasons': ['Rabi', 'Kharif'], 'risk_base': 0.35},
    'Soybean': {'temp': (20, 32), 'rain': (600, 950), 'hum': (60, 75), 'ph': (6.0, 7.0), 'n': (20, 50), 'p': (50, 80), 'k': (30, 60), 'soils': ['Black', 'Loamy'], 'water': ['Moderate'], 'seasons': ['Kharif'], 'risk_base': 0.29},
    'Pulses': {'temp': (18, 30), 'rain': (350, 650), 'hum': (40, 65), 'ph': (6.2, 7.5), 'n': (15, 35), 'p': (30, 60), 'k': (20, 40), 'soils': ['Loamy', 'Sandy', 'Red loam', 'Black'], 'water': ['Low', 'Moderate'], 'seasons': ['Kharif', 'Rabi'], 'risk_base': 0.20}
}

data = []
for crop_name, p in crop_profiles.items():
    for _ in range(500):
        temp = np.random.uniform(p['temp'][0] - 2, p['temp'][1] + 2)
        rain = np.random.uniform(max(100, p['rain'][0] - 50), p['rain'][1] + 80)
        hum = np.clip(np.random.uniform(p['hum'][0] - 8, p['hum'][1] + 8), 20, 98)
        ph = np.clip(np.random.uniform(p['ph'][0] - 0.5, p['ph'][1] + 0.5), 4.5, 9.0)
        n = np.clip(np.random.uniform(p['n'][0] - 10, p['n'][1] + 15), 5, 300)
        p_val = np.clip(np.random.uniform(p['p'][0] - 10, p['p'][1] + 15), 5, 150)
        k = np.clip(np.random.uniform(p['k'][0] - 10, p['k'][1] + 15), 5, 200)
        
        soil = np.random.choice(p['soils']) if np.random.rand() > 0.1 else np.random.choice(soil_types)
        water = np.random.choice(p['water']) if np.random.rand() > 0.1 else np.random.choice(water_levels)
        season = np.random.choice(p['seasons']) if np.random.rand() > 0.1 else np.random.choice(seasons)
        land = np.random.uniform(0.5, 10.0)
        
        risk_noise = np.random.normal(0, 0.05)
        calculated_risk = np.clip(p['risk_base'] + risk_noise + (0.1 if soil not in p['soils'] else 0.0) + (0.12 if water not in p['water'] else 0.0), 0.05, 0.95)
        
        data.append({
            'temperature': round(temp, 2),
            'rainfall': round(rain, 2),
            'humidity': round(hum, 2),
            'ph': round(ph, 2),
            'nitrogen': round(n, 2),
            'phosphorus': round(p_val, 2),
            'potassium': round(k, 2),
            'soil_type': soil,
            'water_level': water,
            'season': season,
            'land_acres': round(land, 2),
            'risk_score': round(calculated_risk, 3),
            'crop': crop_name
        })

df = pd.DataFrame(data)
df.to_csv('synthetic_crop_data.csv', index=False)

le_crop = LabelEncoder()
df['crop_encoded'] = le_crop.fit_transform(df['crop'])

le_soil = LabelEncoder()
df['soil_encoded'] = le_soil.fit_transform(df['soil_type'])

le_water = LabelEncoder()
df['water_encoded'] = le_water.fit_transform(df['water_level'])

le_season = LabelEncoder()
df['season_encoded'] = le_season.fit_transform(df['season'])

feature_cols = [
    'temperature', 'rainfall', 'humidity', 'ph', 
    'nitrogen', 'phosphorus', 'potassium', 
    'soil_encoded', 'water_encoded', 'season_encoded', 'land_acres'
]

X = df[feature_cols]
y_crop = df['crop_encoded']
y_risk = df['risk_score']

X_train, X_test, y_crop_train, y_crop_test, y_risk_train, y_risk_test = train_test_split(
    X, y_crop, y_risk, test_size=0.2, random_state=42, stratify=y_crop
)

clf = XGBClassifier(
    n_estimators=180,
    learning_rate=0.08,
    max_depth=5,
    subsample=0.85,
    colsample_bytree=0.85,
    objective='multi:softprob',
    num_class=len(crops),
    random_state=42
)
clf.fit(X_train, y_crop_train)

acc = accuracy_score(y_crop_test, clf.predict(X_test))

reg_risk = XGBRegressor(
    n_estimators=100,
    learning_rate=0.07,
    max_depth=4,
    random_state=42
)
reg_risk.fit(X_train, y_risk_train)

joblib.dump(clf, 'models/crop_xgb_classifier.joblib')
joblib.dump(reg_risk, 'models/risk_xgb_regressor.joblib')
joblib.dump(le_crop, 'models/crop_label_encoder.joblib')
joblib.dump(le_soil, 'models/soil_label_encoder.joblib')
joblib.dump(le_water, 'models/water_label_encoder.joblib')
joblib.dump(le_season, 'models/season_label_encoder.joblib')

metadata = {
    'features': feature_cols,
    'crops': list(le_crop.classes_),
    'soils': list(le_soil.classes_),
    'water_levels': list(le_water.classes_),
    'seasons': list(le_season.classes_),
    'accuracy': float(acc)
}

with open('models/model_metadata.json', 'w') as f:
    json.dump(metadata, f, indent=2)

print(f'Done training. Model accuracy: {acc:.4f}')
