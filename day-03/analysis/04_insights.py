
import pandas as pd

df = pd.read_csv("../dataset/cleaned_facility_data.csv")

# Location with lowest cleanliness
cleanliness = df.groupby("location")["cleanliness_score"].mean()
lowest_location = cleanliness.idxmin()

# Location with highest complaints
complaints = df.groupby("location")["complaints"].sum()
highest_complaints = complaints.idxmax()

# Most common waste level
waste = df["waste_level"].value_counts()
common_waste = waste.idxmax()

print("===== FACILITY DATA INSIGHTS =====")

print(
    "\n1. Lowest average cleanliness:",
    lowest_location,
    "with score",
    round(cleanliness.min(), 2)
)

print(
    "\n2. Highest complaints:",
    highest_complaints,
    "with",
    int(complaints.max()),
    "complaints"
)

print(
    "\n3. Most common waste level:",
    common_waste,
    "with",
    int(waste.max()),
    "facilities"
)

print("\n===== INSIGHTS COMPLETED =====")
