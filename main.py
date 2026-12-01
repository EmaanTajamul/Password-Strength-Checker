
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Password Strength Checker API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained model
model = joblib.load("models/basic_random_forest.pkl")

# Request schema
class PasswordRequest(BaseModel):
    password: str

# Extract the five basic features
def extract_features(password):
    return pd.DataFrame([{
        "length": len(password),
        "uppercase": sum(char.isupper() for char in password),
        "lowercase": sum(char.islower() for char in password),
        "digits": sum(char.isdigit() for char in password),
        "symbols": sum(not char.isalpha() and not char.isdigit() for char in password)
    }])

# Health check
@app.get("/")
def home():
    return {"message": "Password Strength Checker API is running"}

# Prediction endpoint
@app.post("/predict")
def predict_strength(request: PasswordRequest):

    password = request.password

    if not password:
        return {"error": "Password cannot be empty"}

    features = extract_features(password)

    prediction = int(model.predict(features)[0])

    labels = {
        0: "Weak",
        1: "Medium",
        2: "Strong"
    }

    return {
        "strength": labels[prediction],
        "prediction": prediction
    }
