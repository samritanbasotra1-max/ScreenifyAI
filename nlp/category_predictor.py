import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score


# ==========================================
# 1. LOAD DATASET
# ==========================================

df = pd.read_csv("Resume.csv")

print("Dataset loaded successfully!")
print("Total resumes:", len(df))


# ==========================================
# 2. SELECT REQUIRED COLUMNS
# ==========================================

df = df[["Resume_str", "Category"]]

# Remove rows with missing values
df = df.dropna()

print("Usable resumes:", len(df))
print("Number of categories:", df["Category"].nunique())


# ==========================================
# 3. INPUT AND TARGET
# ==========================================

X = df["Resume_str"]
y = df["Category"]


# ==========================================
# 4. SPLIT DATASET
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# ==========================================
# 5. TF-IDF VECTORIZATION
# ==========================================

vectorizer = TfidfVectorizer(
    stop_words="english",
    max_features=5000
)

X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

print("TF-IDF vectorization completed!")


# ==========================================
# 6. TRAIN LOGISTIC REGRESSION MODEL
# ==========================================

model = LogisticRegression(
    max_iter=1000
)

model.fit(X_train_tfidf, y_train)

print("Model training completed!")


# ==========================================
# 7. SAVE MODEL AND TF-IDF VECTORIZER
# ==========================================

joblib.dump(model, "resume_model.pkl")

joblib.dump(
    vectorizer,
    "tfidf_vectorizer.pkl"
)

print("Model saved as resume_model.pkl")
print("TF-IDF vectorizer saved as tfidf_vectorizer.pkl")


# ==========================================
# 8. TEST MODEL
# ==========================================

y_pred = model.predict(X_test_tfidf)

accuracy = accuracy_score(y_test, y_pred)

print()
print("==========================================")
print("MODEL PERFORMANCE")
print("==========================================")

print("Accuracy:", round(accuracy * 100, 2), "%")


# ==========================================
# 9. TEST WITH SAMPLE RESUME
# ==========================================

sample_resume = """
Java developer with experience in Spring Boot,
REST APIs, SQL, Git, HTML, CSS and JavaScript.

Experienced in developing backend applications,
working with databases and building web applications.
"""


sample_vector = vectorizer.transform(
    [sample_resume]
)

prediction = model.predict(sample_vector)


# ==========================================
# 10. DISPLAY PREDICTION
# ==========================================

print()
print("==========================================")
print("SAMPLE RESUME PREDICTION")
print("==========================================")

print("Sample Resume:")
print(sample_resume)

print("Predicted Category:", prediction[0])

print()
print("==========================================")
print("NLP CATEGORY PREDICTOR READY!")
print("==========================================")