# 🤖 AI Live Chat Agent

An AI-powered live chat application designed for customer support use cases.  
This project demonstrates full-stack development with LLM integration, session-based conversations, and a modern chat UI.

---

## 🚀 Features

- Real-time AI chat responses
- Session-based conversation handling
- Groq LLM integration
- WhatsApp-style chat interface
- Backend API with Express & TypeScript
- Prisma ORM with SQLite database
- Clean and modular architecture
- Error handling and fallback responses

---

## 🧱 Tech Stack

### Frontend
- React (Vite)
- JavaScript
- CSS (Custom chat UI)

### Backend
- Node.js
- TypeScript
- Express.js
- Prisma ORM
- SQLite

### AI / LLM
- Groq API
- Model: llama-3.1-8b-instant

---

## 📁 Project Structure

ai-live-chat-agent/
│
├── backend/
│ ├── prisma/
│ │ └── schema.prisma
│ ├── src/
│ │ ├── routes/
│ │ │ └── chat.routes.ts
│ │ ├── services/
│ │ │ └── llm.service.ts
│ │ ├── db/
│ │ │ └── prisma.ts
│ │ ├── app.ts
│ │ └── server.ts
│ ├── .env
│ └── package.json
│
├── frontend/
│ ├── index.html
│ ├── package.json
│ └── src/
│ ├── main.jsx
│ ├── App.jsx
│ ├── api/
│ │ └── chatApi.js
│ ├── components/
│ │ ├── ChatBox.jsx
│ │ ├── Message.jsx
│ │ └── InputBox.jsx
│ └── styles/
│ └── chat.css
│
└── README.md     


---

## ⚙️ Environment Variables

Create a `.env` file inside the `backend` folder:

PORT=3000
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant


---

## ▶️ How to Run the Project

### Backend



cd backend
npm install
npx prisma migrate dev
npm run dev


Backend runs on:


http://localhost:3000


---

### Frontend



cd frontend
npm install
npm run dev


Frontend runs on:


http://localhost:5173


---

## 🔌 API Endpoint

### POST `/chat/message`

**Request**


{
"message": "What is your return policy?",
"sessionId": "optional"
}


**Response**


{
"reply": "AI generated response",
"sessionId": "unique-session-id"
}


---

## 🧠 Working Flow

1. User types a message in the chat UI
2. Frontend sends request to backend API
3. Backend forwards context to Groq LLM
4. AI generates a response
5. Response is stored and returned with session ID
6. Frontend updates chat UI

---

## 🧪 Use Cases

- Customer support chatbot
- FAQ assistant
- E-commerce live chat
- AI learning assistant

---

## 🛡️ Error Handling

- Empty input validation
- AI API failure fallback response
- Session-safe conversation handling

---

## 🚀 Future Enhancements

- User authentication
- Chat history dashboard
- Multi-language support
- PostgreSQL database
- Deployment (Vercel + Render)

---

## 📄 Assignment Context

Built as part of a **Software Engineer Hiring Assignment**, showcasing:
- Full-stack development
- LLM integration
- Clean code structure
- Real-world AI application

---

## 👨‍💻 Author

**Pavan kumar**  
Final Year B.Tech (CSE – AI/ML)  
Full Stack & AI Developer