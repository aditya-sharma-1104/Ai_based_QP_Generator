<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1a2e,50:16213e,100:0f3460&height=140&section=header&text=QuestAI&fontSize=50&fontColor=ffffff&fontAlignY=55"/>
</p>

<h3 align="center">AI Academic Intelligence System — Automated Exam & Question Paper Generator</h3>

<p align="center">
  <img src="https://img.shields.io/badge/AI-Google%20Gemini-4285F4?style=for-the-badge&logo=google" />
  <img src="https://img.shields.io/badge/Frontend-React.js-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Backend-Flask-black?style=for-the-badge&logo=flask" />
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb" />
</p>

---

## 🤖 What is QuestAI?

QuestAI is an **AI-powered academic examination platform** that transforms the tedious process of writing exam papers into a fast, intelligent, and fully automated workflow. Built for **educators and institutions**, it uses Google Gemini AI to generate university-level question papers — complete with answer keys and solutions — from custom inputs or uploaded PDF materials.

---

## ✨ Key Features

### 📝 1. Automated Exam Generation
Input a subject, topics, difficulty level, total marks, and duration. QuestAI instantly generates a complete, structured question paper including:
- ✅ Multiple Choice Questions (MCQs)
- ✅ Short Answer Questions
- ✅ Long Answer / Essay Questions
- ✅ Full Answer Key
- ✅ Step-by-Step Solutions

### 📄 2. PDF Neural Processing — Teacher Notes → Exam
Upload your own **lecture notes, syllabus, or study materials as a PDF**. QuestAI extracts the content and forces the AI to generate questions **exclusively from your uploaded material** — not general knowledge.

### 🔁 3. Exam Pattern Cloning
Upload a **previous year's question paper**. QuestAI analyzes its structure, marks distribution, and difficulty balance, then generates a **brand new exam that mirrors the exact same pattern** with fresh questions.

### 📊 4. Analytics Dashboard
Enterprise-grade analytics built with Recharts:
- Difficulty Distribution (Easy / Medium / Hard pie charts)
- Topic Coverage (bar charts showing most-tested topics)
- AI generation performance metrics

### 🔐 5. Role-Based Access Control (RBAC)
- **Educator role** — full exam generation, upload, analytics
- **Student role** — view and attempt generated papers
- Secure authentication and role-based navigation

### 🎨 6. Premium Sci-Fi Interface
- Built with React, Tailwind CSS, and Framer Motion
- Glassmorphism, neon glows, animated backgrounds
- Multi-tab preview: Question Paper | Answer Key | Solutions
- Fully responsive design

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Tailwind CSS, Framer Motion, Recharts |
| Backend | Flask, Python |
| AI / LLM | Google Gemini API, NLP, Prompt Engineering |
| PDF Processing | PDF text extraction pipeline |
| Database | MongoDB |
| Access Control | RBAC (Role-Based Access Control) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- Python >= 3.9
- MongoDB running locally or Atlas URI
- Google Gemini API key

### Frontend Setup
```bash
git clone https://github.com/aditya-sharma-1104/Ai_based_QP_Generator.git
cd Ai_based_QP_Generator/frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Environment Variables
```env
GEMINI_API_KEY=your_gemini_api_key
MONGO_URI=your_mongodb_connection_string
FLASK_ENV=development
```

---

## 👨‍💻 Author

**Aditya Kumar Sharma**  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/aditya-kumar-sharma-700652193/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-black?style=flat&logo=github)](https://github.com/aditya-sharma-1104)

---

<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1a2e,50:16213e,100:0f3460&height=100&section=footer"/>
</p>
