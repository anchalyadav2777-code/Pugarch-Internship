
import pandas as pd

# Load the dataset
df = pd.read_csv("../dataset/facility_hygiene.csv")

print("===== ORIGINAL DATASET =====")
print(df.head())

print("\nDataset Shape:", df.shape)

# Check missing values
print("\n===== MISSING VALUES =====")
print(df.isnull().sum())

# Check duplicate records
print("\nDuplicate Records:", df.duplicated().sum())

# Remove duplicate records
df = df.drop_duplicates()

# Check invalid numerical values
df.loc[~df["cleanliness_score"].between(1, 10), "cleanliness_score"] = pd.NA
df.loc[~df["odor_score"].between(1, 10), "odor_score"] = pd.NA

for column in ["complaints", "footfall", "hours_since_cleaning"]:
    df.loc[df[column] < 0, column] = pd.NA

# Handle missing numerical values
numeric_columns = [
    "cleanliness_score",
    "odor_score",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

for column in numeric_columns:
    df[column] = df[column].fillna(df[column].median())

# Handle missing categorical values
categorical_columns = ["waste_level", "hygiene_risk"]

for column in categorical_columns:
    df[column] = df[column].fillna(df[column].mode()[0])

# Check valid categories
df = df[df["waste_level"].isin(["Low", "Medium", "High"])]
df = df[df["hygiene_risk"].isin(["Low", "Medium", "High"])]

# Save cleaned dataset
df.to_csv("../dataset/cleaned_facility_hygiene.csv", index=False)

print("\n===== CLEANED DATASET =====")
print(df.head())

print("\nCleaned Dataset Shape:", df.shape)

print("\nRemaining Missing Values:")
print(df.isnull().sum())

print("\nCleaned dataset saved successfully!")
