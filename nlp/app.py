from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)

# Load the trained NLP model
model = joblib.load("resume_model.pkl")

# Load the TF-IDF vectorizer
vectorizer = joblib.load("tfidf_vectorizer.pkl")


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Screenify AI NLP Service is running"
    })


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        resume_text = data.get("resume_text", "")

        if not resume_text:
            return jsonify({
                "error": "Resume text is required"
            }), 400

        # Convert resume text into TF-IDF features
        resume_vector = vectorizer.transform([resume_text])

        # Predict resume category
        prediction = model.predict(resume_vector)

        category = prediction[0]

        return jsonify({
            "category": category
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )