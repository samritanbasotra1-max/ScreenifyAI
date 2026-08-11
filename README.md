# 🤖 Screenify AI
Link :https://screenifyai-1.onrender.com/
AI-powered Resume Analysis and Screening System that analyzes resumes against job descriptions and provides intelligent insights to help candidates improve their resumes.

## 🚀 Features

- 📄 Resume PDF upload
- 🤖 AI-powered resume analysis using Google Gemini
- 🎯 ATS Score calculation
- 📊 Detailed score breakdown
- 📂 Resume category prediction using NLP and Machine Learning
- ✅ Matched skills detection
- 🧩 Missing skills detection
- 💡 Resume improvement suggestions
- 🎤 AI-generated interview questions
- 📥 Downloadable analysis report

## 🛠️ Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Java
- Spring Boot
- Apache PDFBox

### AI / Machine Learning
- Google Gemini API
- Python
- Flask
- TF-IDF
- Machine Learning Classification Model
- Scikit-learn

### Deployment
- Render
- GitHub

## 🏗️ System Architecture

```text
User
  │
  ▼
Frontend
  │
  │ Resume + Job Description
  ▼
Spring Boot Backend
  │
  ├──────────────► PDF Text Extraction
  │
  ├──────────────► Gemini AI
  │                    │
  │                    ▼
  │              Resume Analysis
  │
  └──────────────► NLP Service
                       │
                       ▼
                  TF-IDF Vectorizer
                       │
                       ▼
                 ML Classification
                       │
                       ▼
                Resume Category
                       │
                       ▼
                   Frontend
                       │
                       ▼
                Analysis Results
