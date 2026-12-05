
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer

print("===== FEATURE ENGINEERING =====")

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_hygiene.csv")

# Separate input features and target
X = df.drop(columns=["facility_id", "hygiene_risk"])
y = df["hygiene_risk"]

print("\nInput Features:")
print(X.head())

print("\nTarget Labels:")
print(y.head())

# Identify categorical and numerical columns
categorical_features = ["waste_level"]

numerical_features = [
    "cleanliness_score",
    "odor_score",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

# Encode categorical feature
preprocessor = ColumnTransformer(
    transformers=[
        ("category", OneHotEncoder(handle_unknown="ignore"),
         categorical_features),
        ("numeric", "passthrough", numerical_features)
    ]
)

# Split dataset before fitting preprocessing
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Fit only on training data to avoid data leakage
X_train_processed = preprocessor.fit_transform(X_train)
X_test_processed = preprocessor.transform(X_test)

print("\nTraining Records:", X_train_processed.shape[0])
print("Testing Records:", X_test_processed.shape[0])

print("\nProcessed Training Features Shape:",
      X_train_processed.shape)

print("Processed Testing Features Shape:",
      X_test_processed.shape)

print("\nTarget Distribution in Training Data:")
print(y_train.value_counts())

print("\nTarget Distribution in Testing Data:")
print(y_test.value_counts())

print("\n===== FEATURE ENGINEERING COMPLETED =====")
