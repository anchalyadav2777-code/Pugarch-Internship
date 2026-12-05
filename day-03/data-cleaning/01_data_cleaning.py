
import pandas as pd

# Read dataset
df = pd.read_csv("../dataset/facility_data.csv")

print("===== ORIGINAL DATASET =====")
print(df)

# 1. Total records
print("\nTotal Records:", len(df))

# 2. Missing values
print("\nMissing Values:")
print(df.isnull().sum())

# 3. Duplicate records
print("\nDuplicate Records:", df.duplicated().sum())

# 4. Remove duplicate records
df = df.drop_duplicates()

# 5. Handle invalid numerical values
# Cleanliness and odor scores must be between 1 and 10
df.loc[
    ~df["cleanliness_score"].between(1, 10),
    "cleanliness_score"
] = pd.NA

df.loc[
    ~df["odor_score"].between(1, 10),
    "odor_score"
] = pd.NA

# Footfall and complaints cannot be negative
df.loc[df["footfall"] < 0, "footfall"] = pd.NA
df.loc[df["complaints"] < 0, "complaints"] = pd.NA

# 6. Handle invalid categories
valid_waste = ["Low", "Medium", "High"]

df.loc[
    ~df["waste_level"].isin(valid_waste),
    "waste_level"
] = pd.NA

valid_water = ["Yes", "No"]

df.loc[
    ~df["water_availability"].isin(valid_water),
    "water_availability"
] = pd.NA

# 7. Validate inspection dates
df["inspection_date"] = pd.to_datetime(
    df["inspection_date"],
    errors="coerce"
)

# 8. Fill missing values
df["cleanliness_score"] = df["cleanliness_score"].fillna(
    df["cleanliness_score"].median()
)

df["odor_score"] = df["odor_score"].fillna(
    df["odor_score"].median()
)

df["footfall"] = df["footfall"].fillna(
    df["footfall"].median()
)

df["complaints"] = df["complaints"].fillna(
    df["complaints"].median()
)

df["waste_level"] = df["waste_level"].fillna("Unknown")
df["water_availability"] = df["water_availability"].fillna("Unknown")

# 9. Display cleaned data
print("\n===== CLEANED DATASET =====")
print(df)

# 10. Check remaining missing values
print("\nRemaining Missing Values:")
print(df.isnull().sum())

# 11. Save cleaned dataset
df.to_csv("../dataset/cleaned_facility_data.csv", index=False)

print("\nCleaned dataset saved successfully!")
