import joblib


# Load trained model
model = joblib.load("resume_model.pkl")

# Load TF-IDF vectorizer
vectorizer = joblib.load("tfidf_vectorizer.pkl")


# Resume text for prediction
resume_text = """
Java developer with experience in Spring Boot,
REST APIs, SQL, Git, HTML, CSS and JavaScript.

Experienced in developing backend applications,
working with databases and building web applications.
"""


# Convert resume text using the same TF-IDF vectorizer
resume_vector = vectorizer.transform([resume_text])


# Predict category
prediction = model.predict(resume_vector)


print("==========================================")
print("       SCREENIFY AI - NLP PREDICTION")
print("==========================================")

print("Predicted Resume Category:", prediction[0])