# Password Strength Checker

A machine learning-powered web application that classifies password strength into three categories: **Weak, Medium, and Strong**.

Built using Python, Scikit-learn, FastAPI, and a responsive HTML, CSS, and JavaScript frontend.

## Features

- Real-time password strength prediction
- Random Forest classification model
- FastAPI backend
- Interactive web interface
- Five numerical features extracted from passwords:
  - Password length
  - Uppercase character count
  - Lowercase character count
  - Digit count
  - Special character count

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend and ML development |
| Scikit-learn | Model training and prediction |
| Random Forest | Classification algorithm |
| FastAPI | REST API |
| Pandas & NumPy | Data processing |
| HTML, CSS, JavaScript | Frontend |

## Model Performance

The deployed Random Forest model achieved the following results on the test dataset:

| Metric | Score |
|---|---:|
| Accuracy | 67.02% |
| Macro F1-score | 65.42% |

The model uses five basic numerical features. Its predictions are estimates, not a definitive measure of password security.

## Project Structure

```text
Password-Strength-Checker/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── models/
│   └── basic_random_forest.pkl
│
├── main.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/EmaanTajamul/Password-Strength-Checker.git
```

### 2. Navigate to the project directory

```bash
cd Password-Strength-Checker
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the environment

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

## Run the Application

### Start the FastAPI backend

```bash
python -m uvicorn main:app --reload
```

Backend:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

### Launch the frontend

Open `frontend/index.html` using the VS Code Live Server extension.

## API Endpoint

**POST** `/predict`

Example request:

```json
{
  "password": "Example123!"
}
```

Example response:

```json
{
  "strength": "Strong",
  "prediction": 2
}
```

The prediction labels are:

- `0` — Weak
- `1` — Medium
- `2` — Strong

## Dataset and Privacy

The original dataset and generated password-containing CSV files are intentionally excluded from this public repository.

Do not use real or personal passwords for testing.

## Future Improvements

- Improve classification performance
- Explore additional password security features
- Expand model evaluation
- Improve prediction reliability

## Author

**Eman Tajamul**

GitHub: [EmaanTajamul](https://github.com/EmaanTajamul)

---

If you find this project interesting, feel free to explore the repository!
