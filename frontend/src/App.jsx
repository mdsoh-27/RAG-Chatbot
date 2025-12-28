import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import './index.css'

const SUGGESTED_QUESTIONS = [
  "What is the vacation policy?",
  "How do I apply for leave?",
  "What are the working hours?",
  "Tell me about the dress code"
]

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const sendMessage = async (text) => {
    const userMessage = text || input.trim()
    if (!userMessage || isLoading) return

    // Add user message
    const newMessage = { role: 'user', content: userMessage }
    setMessages(prev => [...prev, newMessage])
    setInput('')
    setIsLoading(true)

    try {
      const apiUrl = import.meta.env.API_URL
      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userMessage })
      })

      if (!response.ok) throw new Error('Failed to get response')

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'ai', content: data.answer }])
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, {
        role: 'ai',
        content: '❌ Sorry, I encountered an error. Please make sure the backend server is running.'
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleSuggestedQuestion = (question) => {
    sendMessage(question)
  }

  return (
    <>
      <div className="app">
        {/* Header */}
        <header className="header">
          <div>
            <img src="/logo.png" alt="HR Policy Assistant" style={{ width: '32px', height: '32px', borderRadius: '8px' }} />
            <div>
              <div className="header-title">
                <span>HR Policy Assistant</span>
              </div>
              <div className="header-subtitle">
                RAG Technology • Developed by Sohail
              </div>
            </div>
          </div>
        </header>

        {/* Chat Container */}
        <div className="chat-container">
          <div className="messages-container">
            {messages.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Sparkles size={40} />
                </div>
                <h2>Welcome to HR Policy Assistant!</h2>
                <p>Ask me anything about company policies, leave, working hours, and more.</p>
                <div className="suggested-questions">
                  {SUGGESTED_QUESTIONS.map((question, index) => (
                    <button
                      key={index}
                      className="suggested-question"
                      onClick={() => handleSuggestedQuestion(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((message, index) => (
                  <div key={index} className={`message ${message.role}`}>
                    <div className="message-avatar">
                      {message.role === 'user' ? 'You' : <Sparkles size={18} />}
                    </div>
                    <div className="message-content">
                      {message.role === 'ai' ? (
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      ) : (
                        <p>{message.content}</p>
                      )}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="typing-indicator">
                    <div className="message-avatar"><Sparkles size={18} /></div>
                    <div className="typing-dots">
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="input-container">
            <div className="input-wrapper">
              <textarea
                ref={textareaRef}
                className="input-field"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about HR policies..."
                rows={1}
                disabled={isLoading}
              />
              <button
                className="send-button"
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer below the container */}
      <footer className="footer">
        <p>© 2025 HR Policy Assistant • Developed by Sohail</p>
      </footer>
    </>
  )
}

export default App
