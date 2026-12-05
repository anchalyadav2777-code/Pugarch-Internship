
import pandas as pd

df = pd.read_csv("../dataset/cleaned_facility_data.csv")

print("===== FACILITY DATA ANALYSIS =====")

# Total facilities
print("\nTotal Facilities:", len(df))

# Average cleanliness
print(
    "\nAverage Cleanliness Score:",
    round(df["cleanliness_score"].mean(), 2)
)

# Average odor score
print(
    "Average Odor Score:",
    round(df["odor_score"].mean(), 2)
)

# Total complaints
print("Total Complaints:", df["complaints"].sum())

# Average footfall
print(
    "Average Footfall:",
    round(df["footfall"].mean(), 2)
)

# Location-wise average cleanliness
print("\nLocation-wise Cleanliness:")
print(df.groupby("location")["cleanliness_score"].mean())

# Waste level count
print("\nWaste Level Distribution:")
print(df["waste_level"].value_counts())

# Water availability
print("\nWater Availability:")
print(df["water_availability"].value_counts())

# Complaints by location
print("\nComplaints by Location:")
print(df.groupby("location")["complaints"].sum())

print("\n===== ANALYSIS COMPLETED =====")
