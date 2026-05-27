import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import OneHotEncoder
from sklearn.preprocessing import StandardScaler

from sklearn.impute import SimpleImputer

from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import accuracy_score
from sklearn.metrics import classification_report
from sklearn.metrics import confusion_matrix

# =========================================================
# LOAD DATASET
# =========================================================

print("\nLoading dataset...\n")

df = pd.read_csv("dataset.csv")

# =========================================================
# CLEAN DATA
# =========================================================

print("Cleaning dataset...\n")

df.drop_duplicates(inplace=True)

df.dropna(inplace=True)

# =========================================================
# FEATURES & TARGET
# =========================================================

X = df.drop(columns=[

    "candidate_name",
    "selected"
])

y = df["selected"]

# =========================================================
# FEATURE COLUMNS
# =========================================================

text_features = [

    "resume_skills"
]

categorical_features = [

    "education",
    "role"
]

numeric_features = [

    "experience_years",
    "cgpa",
    "projects",
    "internships",
    "certifications",
    "communication_score",
    "resume_score"
]

# =========================================================
# TEXT TRANSFORMER
# =========================================================

text_transformer = Pipeline([

    ("imputer", SimpleImputer(strategy="constant", fill_value="")),

    ("tfidf", TfidfVectorizer())
])

# =========================================================
# CATEGORICAL TRANSFORMER
# =========================================================

categorical_transformer = Pipeline([

    ("imputer", SimpleImputer(strategy="most_frequent")),

    ("onehot", OneHotEncoder(handle_unknown="ignore"))
])

# =========================================================
# NUMERIC TRANSFORMER
# =========================================================

numeric_transformer = Pipeline([

    ("imputer", SimpleImputer(strategy="median")),

    ("scaler", StandardScaler())
])

# =========================================================
# COLUMN TRANSFORMER
# =========================================================

preprocessor = ColumnTransformer([

    ("text",

     TfidfVectorizer(),

     "resume_skills"),

    ("cat",

     categorical_transformer,

     categorical_features),

    ("num",

     numeric_transformer,

     numeric_features)
])

# =========================================================
# RANDOM FOREST MODEL
# =========================================================

model = RandomForestClassifier(

    n_estimators=300,

    max_depth=15,

    min_samples_split=4,

    min_samples_leaf=2,

    class_weight="balanced",

    random_state=42
)

# =========================================================
# FULL PIPELINE
# =========================================================

pipeline = Pipeline([

    ("preprocessor", preprocessor),

    ("classifier", model)
])

# =========================================================
# TRAIN TEST SPLIT
# =========================================================

X_train, X_test, y_train, y_test = train_test_split(

    X,
    y,

    test_size=0.2,

    random_state=42,

    stratify=y
)

# =========================================================
# TRAIN MODEL
# =========================================================

print("Training AI model...\n")

pipeline.fit(X_train, y_train)

print("Model training completed.\n")

# =========================================================
# PREDICTIONS
# =========================================================

y_pred = pipeline.predict(X_test)

# =========================================================
# ACCURACY
# =========================================================

accuracy = accuracy_score(y_test, y_pred)

print("=================================================")

print(f"Model Accuracy: {round(accuracy * 100, 2)}%")

print("=================================================\n")

# =========================================================
# CLASSIFICATION REPORT
# =========================================================

print("Classification Report:\n")

print(classification_report(y_test, y_pred))

# =========================================================
# CONFUSION MATRIX
# =========================================================

print("Confusion Matrix:\n")

print(confusion_matrix(y_test, y_pred))

# =========================================================
# SAVE MODEL
# =========================================================

joblib.dump(pipeline, "resume_model.pkl")

print("\nAI model saved as resume_model.pkl")

print("\nBackend ready successfully 🔥")