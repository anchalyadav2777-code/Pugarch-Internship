# Day 4 – Machine Learning: Facility Hygiene Risk Prediction

## Project Overview

This project focuses on understanding basic Machine Learning concepts and developing a classification model to predict facility hygiene risk using facility-related data.

The project uses Python, Pandas, NumPy, Matplotlib and Scikit-learn.

## Objectives

- Understand AI, Machine Learning and Deep Learning.
- Learn supervised and unsupervised learning.
- Perform data preprocessing and exploratory data analysis.
- Apply feature engineering and train-test splitting.
- Train and compare Decision Tree and Random Forest classifiers.
- Evaluate models using classification metrics.
- Predict hygiene risk for new facility records.

## Dataset Description

The dataset contains 150 synthetic facility records.

### Input Features

- cleanliness_score
- odor_score
- waste_level
- complaints
- footfall
- hours_since_cleaning

### Target Variable

- hygiene_risk: Low, Medium or High

**Note:** The dataset and target labels are synthetically generated using a predefined scoring rule. They do not represent actual facility inspection results.

## Technologies Used

- Python 3.13
- Pandas
- NumPy
- Matplotlib
- Scikit-learn
- Joblib

## Project Workflow

1. Dataset generation
2. Data cleaning and preprocessing
3. Exploratory Data Analysis (EDA)
4. Feature engineering
5. Train-test split (80% training and 20% testing)
6. Model training
7. Model evaluation
8. New facility risk prediction

## Machine Learning Algorithms

1. Decision Tree Classifier
2. Random Forest Classifier

## Model Evaluation Results

| Metric | Decision Tree | Random Forest |
|---|---:|---:|
| Accuracy | 73.33% | 83.33% |
| Weighted Precision | 0.71 | 0.84 |
| Weighted Recall | 0.73 | 0.83 |
| Weighted F1-score | 0.72 | 0.81 |

Random Forest achieved better overall performance on the test dataset.

Both models struggled to identify the Low-risk category because the test dataset contained only one Low-risk record.

## Prediction Results

Three new facility records were tested using the trained Random Forest model.

| Facility | Predicted Hygiene Risk |
|---|---|
| Facility 1 | High |
| Facility 2 | Medium |
| Facility 3 | Medium |

Predictions are saved in `predictions/predicted_facility_risks.csv`.

## Conclusion

The project demonstrates the basic Machine Learning workflow, from dataset preparation to model training, evaluation and prediction.

Random Forest achieved 83.33% accuracy, outperforming the Decision Tree model on this synthetic dataset.

Further evaluation using larger, balanced and real-world datasets is necessary before using the model for actual hygiene-risk assessment.

## Author

Anchal Yadav

Pugarch Technology – 10-Day Technical Training Internship