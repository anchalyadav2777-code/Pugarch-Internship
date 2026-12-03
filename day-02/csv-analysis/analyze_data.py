
import csv
import json
from collections import Counter

FILE_NAME = "employees.csv"


def analyze_csv():
    try:
        with open(FILE_NAME, "r", newline="", encoding="utf-8") as file:
            reader = csv.DictReader(file)
            records = list(reader)
            print("CSV Columns:", reader.fieldnames)
            print("First Record:", records[0] if records else "No records")

        if not records:
            print("CSV file is empty.")
            return

        print("\n===== CSV DATA ANALYSIS =====")

        # 1. Total records
        print("\nTotal Records:", len(records))

        # 2. Missing values
        missing_count = {}

        for row in records:
            for column, value in row.items():
                if column is None:
                    continue

                if value is None or str(value).strip() == "":
                    missing_count[column] = missing_count.get(column, 0) + 1

        print("\nMissing Values:")

        if missing_count:
            for column, count in missing_count.items():
                print(column, ":", count)
        else:
            print("No missing values.")

        # 3. Duplicate records
        seen = set()
        duplicates = []

        for row in records:
            row_key = json.dumps(row, sort_keys=True)

            if row_key in seen:
                duplicates.append(row)
            else:
                seen.add(row_key)

        print("\nDuplicate Records:", len(duplicates))

        # 4. Salary statistics
        salaries = []

        for row in records:
            try:
                salary = float(row["salary"])

                if salary >= 0:
                    salaries.append(salary)

            except (ValueError, TypeError, KeyError):
                continue

        if salaries:
            print("\nSalary Statistics:")
            print("Average Salary:", round(sum(salaries) / len(salaries), 2))
            print("Minimum Salary:", min(salaries))
            print("Maximum Salary:", max(salaries))
        else:
            print("No valid salary data.")

        # 5. Department-wise statistics
        departments = Counter(
            row["department"].strip()
            for row in records
            if row.get("department") and row["department"].strip()
        )

        print("\nDepartment-wise Employee Count:")

        for department, count in departments.items():
            print(department, ":", count)

        print("\n===== ANALYSIS COMPLETED =====")

    except FileNotFoundError:
        print("Error: employees.csv file not found.")

    except OSError as error:
        print("File error:", error)


if __name__ == "__main__":
    analyze_csv()
