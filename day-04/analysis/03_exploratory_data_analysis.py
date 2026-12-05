
import pandas as pd

df = pd.read_csv("../dataset/cleaned_facility_hygiene.csv")

print("===== EXPLORATORY DATA ANALYSIS =====")

# Dataset information
print("\n1. Dataset Shape:")
print(df.shape)

print("\n2. Column Data Types:")
print(df.dtypes)

# Statistical summary
print("\n3. Statistical Summary:")
print(df.describe())

# Hygiene risk distribution
print("\n4. Hygiene Risk Distribution:")
print(df["hygiene_risk"].value_counts())

# Waste level distribution
print("\n5. Waste Level Distribution:")
print(df["waste_level"].value_counts())

# Average cleanliness by risk
print("\n6. Average Cleanliness by Hygiene Risk:")
print(
    df.groupby("hygiene_risk")["cleanliness_score"].mean()
)

# Average complaints by risk
print("\n7. Average Complaints by Hygiene Risk:")
print(
    df.groupby("hygiene_risk")["complaints"].mean()
)

# Correlation between numerical features
print("\n8. Numerical Feature Correlation:")
print(
    df.select_dtypes(include="number").drop(
        columns=["facility_id"], errors="ignore"
    ).corr().round(2)
)

print("\n===== EDA COMPLETED =====")
