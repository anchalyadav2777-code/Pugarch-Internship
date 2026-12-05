
import csv
import random
import os

random.seed(42)

output_file = "../dataset/facility_hygiene.csv"

waste_options = ["Low", "Medium", "High"]

with open(output_file, "w", newline="") as file:

    writer = csv.writer(file)

    writer.writerow([
        "facility_id",
        "cleanliness_score",
        "odor_score",
        "waste_level",
        "complaints",
        "footfall",
        "hours_since_cleaning",
        "hygiene_risk"
    ])

    for i in range(1, 151):

        cleanliness = random.randint(1, 10)
        odor = random.randint(1, 10)
        waste = random.choice(waste_options)
        complaints = random.randint(0, 25)
        footfall = random.randint(50, 1000)
        hours = random.randint(1, 48)

        # Calculate a sample hygiene risk score
        waste_score = {
            "Low": 0,
            "Medium": 4,
            "High": 8
        }

        risk_score = (
            (10 - cleanliness) * 2
            + odor * 1.5
            + waste_score[waste]
            + complaints * 0.5
            + footfall / 200
            + hours * 0.25
        )

        if risk_score < 22:
            risk = "Low"
        elif risk_score < 40:
            risk = "Medium"
        else:
            risk = "High"

        writer.writerow([
            f"F{i:03d}",
            cleanliness,
            odor,
            waste,
            complaints,
            footfall,
            hours,
            risk
        ])

print("===== DATASET CREATED SUCCESSFULLY =====")
print("Total Records: 150")
print("Output File:", output_file)
print("Target Column: hygiene_risk")
