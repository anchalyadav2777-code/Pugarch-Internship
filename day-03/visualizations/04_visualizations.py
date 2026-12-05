
import pandas as pd
import matplotlib.pyplot as plt
import os

# Read cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_data.csv")

# Create output folder if it does not exist
os.makedirs(".", exist_ok=True)

# 1. Bar Chart - Location-wise Average Cleanliness
cleanliness = df.groupby("location")["cleanliness_score"].mean()

plt.figure(figsize=(8, 5))
cleanliness.plot(kind="bar")
plt.title("Location-wise Average Cleanliness")
plt.xlabel("Location")
plt.ylabel("Average Cleanliness Score")
plt.tight_layout()
plt.savefig("01_cleanliness_bar_chart.png")
plt.show()

# 2. Bar Chart - Complaints by Location
complaints = df.groupby("location")["complaints"].sum()

plt.figure(figsize=(8, 5))
complaints.plot(kind="bar")
plt.title("Complaints by Location")
plt.xlabel("Location")
plt.ylabel("Total Complaints")
plt.tight_layout()
plt.savefig("02_complaints_bar_chart.png")
plt.show()

# 3. Histogram - Footfall Distribution
plt.figure(figsize=(8, 5))
plt.hist(df["footfall"], bins=8, edgecolor="black")
plt.title("Facility Footfall Distribution")
plt.xlabel("Footfall")
plt.ylabel("Frequency")
plt.tight_layout()
plt.savefig("03_footfall_histogram.png")
plt.show()

# 4. Scatter Plot - Footfall vs Complaints
plt.figure(figsize=(8, 5))
plt.scatter(df["footfall"], df["complaints"])
plt.title("Footfall vs Complaints")
plt.xlabel("Footfall")
plt.ylabel("Complaints")
plt.tight_layout()
plt.savefig("04_footfall_complaints_scatter.png")
plt.show()

# 5. Pie Chart - Waste Level Distribution
waste = df["waste_level"].value_counts()

plt.figure(figsize=(7, 7))
plt.pie(
    waste,
    labels=waste.index,
    autopct="%1.1f%%",
    startangle=90
)
plt.title("Waste Level Distribution")
plt.tight_layout()
plt.savefig("05_waste_distribution_pie.png")
plt.show()

print("All five visualizations created successfully!")
