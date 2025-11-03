# 🤖 AI Chatbot (Full-Stack App)

An intelligent **AI Chatbot** built with **React (Frontend)** and **Node.js (Backend)** powered by **Google Gemini API**.  
It provides a smooth chat experience, dynamic responses, and a modern UI — designed for speed, simplicity, and interactivity.

---

## 🚀 Features

✨ **Smart AI Responses** – Uses Gemini API for intelligent, human-like chat  
⚡ **Real-Time Messaging** – Smooth and instant message updates  
🎨 **Modern UI** – Clean, responsive, and minimal chat interface  
🔒 **Environment Safe** – Securely stores your API keys in `.env`  
🧩 **Full Stack Ready** – Client + Server setup for flexible deployment  
🌐 **Vercel / Netlify / Render Compatible** – Easily host your project anywhere  

---

## 🛠️ Tech Stack

**Frontend (Client):**
- React.js (Vite)
- Tailwind CSS
- Axios / Fetch
- HTML5 / CSS3 / JavaScript (ES6)

**Backend (Server):**
- Node.js
- Express.js
- Google Gemini API
- dotenv for environment management

---
## 📁 Folder Structure

AiChatbot
├─ Client
│  └─ chat
│     ├─ public
│     ├─ src
│     │  ├─ components
│     │  ├─ assets
│     │  ├─ App.jsx
│     │  ├─ main.jsx
│     │  └─ index.css
│     ├─ package.json
│     ├─ vite.config.js
│     └─ README.md
│
└─ Server
   ├─ index.js
   ├─ package.json
   ├─ .env
   └─ node_modules




---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/chiragp2004/Ui-to-PDF.git
cd AiChatbot
2️⃣ Setup the Client
bash
Copy code
cd Client/chat
npm install
Create a .env file inside the chat folder:

ini
Copy code
VITE_GEMINI_API_KEY=your_gemini_api_key_here
Then run:

bash
Copy code
npm run dev
Your app will be live at http://localhost:5173

3️⃣ Setup the Server
bash
Copy code
cd ../../Server
npm install
Create a .env file inside the Server folder:

ini
Copy code
API_KEY=your_gemini_api_key_here
PORT=5000
Run the server:

bash
Copy code
node index.js
Your backend will run at: http://localhost:5000

🧠 How It Works
The user types a message in the chatbox.

The frontend sends the query to the backend (Node server).

The backend calls the Gemini API using the provided API key.

The AI response is sent back to the React UI.

The message updates in real-time on the chat interface.

🚀 Deployment
🌐 Frontend
You can deploy the Client folder to:

Vercel

Netlify

Run build command:

bash
Copy code
npm run build
☁️ Backend
You can deploy the Server folder to:

Render

Railway

Vercel (Serverless Function)

🧾 License
This project is open-source and available under the MIT License.
Feel free to modify and use it for learning, experimentation, or personal projects.

✨ Author
👨‍💻 Chirag Pandhare
📧 your-chiragpandhare2004@gmail.com
🔗 https://github.com/chiragp2004
⭐ If you like this project, don’t forget to star the repository!

