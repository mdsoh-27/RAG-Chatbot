# HR Policy Assistant - RAG Chatbot

A modern, AI-powered chatbot that answers questions about HR policies using Retrieval-Augmented Generation (RAG) technology.

![HR Policy Assistant](frontend/public/logo.png)

## 🌟 Features

- **Intelligent Q&A**: Ask questions about company policies in natural language
- **RAG Technology**: Retrieves relevant information from HR policy documents
- **Modern UI**: Beautiful, responsive chat interface with gradient design
- **Fast Responses**: Powered by Groq's Llama 3.1 8B model
- **Local Embeddings**: Free HuggingFace embeddings for document processing
- **Real-time Chat**: Typing indicators and smooth animations

## 🏗️ Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   React     │─────▶│  Flask API   │─────▶│ Groq Llama  │
│  Frontend   │      │   Backend    │      │   3.1 8B    │
└─────────────┘      └──────────────┘      └─────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │ FAISS Vector │
                     │    Store     │
                     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │ HuggingFace  │
                     │  Embeddings  │
                     └──────────────┘
```

## 🚀 Tech Stack

### Backend
- **Framework**: Flask
- **LLM**: Groq API (Llama 3.1 8B Instant)
- **Embeddings**: HuggingFace (sentence-transformers)
- **Vector Store**: FAISS
- **Document Processing**: LangChain, PyPDF

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS
- **Markdown**: react-markdown
- **Icons**: lucide-react

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- Groq API Key ([Get one here](https://console.groq.com/keys))

## 🛠️ Installation

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd "RAG Chatbot"
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Create .env file and add:
# GROQ_API_KEY=your_groq_api_key_here

# Ingest documents (create FAISS index)
python rag/ingest.py
```

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
# Create .env file and add:
# API_URL=http://localhost:5000
```

## 🎯 Usage

### Start Backend
```bash
cd backend
python app.py
```
Backend runs on: http://localhost:5000

### Start Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:5173

### Open Browser
Navigate to http://localhost:5173 and start chatting!

## 📁 Project Structure

```
RAG Chatbot/
├── backend/
│   ├── app.py              # Flask application
│   ├── routes/
│   │   └── chat.py         # Chat endpoint
│   ├── rag/
│   │   ├── chain.py        # QA chain with Groq
│   │   ├── ingest.py       # Document ingestion
│   │   ├── loader.py       # PDF loader
│   │   ├── chunker.py      # Text chunking
│   │   └── vectorstore.py  # FAISS vector store
│   ├── data/
│   │   └── docs/           # PDF documents
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main React component
│   │   └── index.css       # Styling
│   ├── public/
│   │   └── logo.png        # App logo
│   └── package.json        # Node dependencies
└── README.md               # This file
```

## 🎨 Features Showcase

- ✨ **Modern Gradient UI**: Beautiful purple gradient background
- 💬 **Chat Interface**: WhatsApp/ChatGPT-style message bubbles
- 📝 **Markdown Support**: Formatted responses with code highlighting
- 🎯 **Suggested Questions**: Quick start prompts
- 💫 **Typing Indicators**: Visual feedback while AI is thinking
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- 🎴 **Framed Layout**: Premium card-style container

## 🔧 Configuration

### Backend (.env)
```env
GROQ_API_KEY=your_groq_api_key_here
```

### Frontend (.env)
```env
API_URL=http://localhost:5000
```

## 📚 Adding New Documents

1. Place PDF files in `backend/data/docs/`
2. Run the ingestion script:
```bash
cd backend
python rag/ingest.py
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Designed by Sohail**

## 🙏 Acknowledgments

- Groq for fast LLM inference
- HuggingFace for free embeddings
- LangChain for RAG framework
- React and Vite for frontend tooling

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**© 2025 HR Policy Assistant | Designed by Sohail**
