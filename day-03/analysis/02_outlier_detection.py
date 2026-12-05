
import pandas as pd

# Read cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_data.csv")

columns = [
    "cleanliness_score",
    "odor_score",
    "footfall",
    "complaints"
]

print("===== OUTLIER DETECTION =====")

for column in columns:

    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)

    IQR = Q3 - Q1

    lower_limit = Q1 - 1.5 * IQR
    upper_limit = Q3 + 1.5 * IQR

    outliers = df[
        (df[column] < lower_limit) |
        (df[column] > upper_limit)
    ]

    print("\nColumn:", column)
    print("Lower Limit:", round(lower_limit, 2))
    print("Upper Limit:", round(upper_limit, 2))
    print("Outlier Count:", len(outliers))

    if not outliers.empty:
        print("Outlier Values:")
        print(outliers[["facility_id", column]])

print("\n===== OUTLIER ANALYSIS COMPLETED =====")
