import { useState, useEffect, useRef } from 'react';
import { Heart, Clock, Frown, Zap, MessageSquare, Send, User, Bot, X } from 'lucide-react';

export default function Counseling() {
    const [chatOpen, setChatOpen] = useState(false);
    const [activeTopic, setActiveTopic] = useState(null);

    const topics = [
        { id: 'stress', title: 'Academic Stress', icon: <Zap size={32} />, color: '#ef4444' },
        { id: 'anxiety', title: 'Exam Anxiety', icon: <Frown size={32} />, color: '#f59e0b' },
        { id: 'confidence', title: 'Confidence Building', icon: <Heart size={32} />, color: '#ec4899' },
        { id: 'time', title: 'Time Management', icon: <Clock size={32} />, color: '#3b82f6' },
    ];

    const handleTopicClick = (topic) => {
        setActiveTopic(topic);
        setChatOpen(true);
    };

    return (
        <div className="page-container counseling-page">
            <div className="container">
                <div className="header-section animate-fade-in">
                    <h1>AI Student Counseling</h1>
                    <p>A safe space to talk, express, and find solutions with AI empathy.</p>
                </div>

                <div className="topics-grid">
                    {topics.map(topic => (
                        <div
                            key={topic.id}
                            className="glass-card topic-card"
                            onClick={() => handleTopicClick(topic)}
                            style={{ '--hover-color': topic.color }}
                        >
                            <div className="icon-box" style={{ color: topic.color }}>
                                {topic.icon}
                            </div>
                            <h3>{topic.title}</h3>
                            <p>Get personalized support and coping strategies.</p>
                            <button className="btn-text">Chat Now <MessageSquare size={16} /></button>
                        </div>
                    ))}
                </div>

                {chatOpen && <ChatInterface topic={activeTopic} onClose={() => setChatOpen(false)} />}
            </div>

            <style jsx>{`
        .counseling-page {
          padding-top: 100px;
          min-height: 100vh;
        }
        .header-section {
          text-align: center;
          margin-bottom: 4rem;
        }
        .header-section h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .topics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }
        .topic-card {
          cursor: pointer;
          text-align: center;
          padding: 3rem 2rem;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .topic-card:hover {
          border-color: var(--hover-color);
          box-shadow: 0 10px 30px -10px var(--hover-color);
        }
        .icon-box {
          margin-bottom: 1.5rem;
        }
        .btn-text {
          margin-top: 1.5rem;
          background: none;
          color: var(--primary);
          border: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
      `}</style>
        </div>
    );
}

function ChatInterface({ topic, onClose }) {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: `Hi there. I see you're looking for help with ${topic?.title || 'support'}. How are you feeling right now?` }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const newMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, newMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const response = {
                id: Date.now() + 1,
                sender: 'bot',
                text: "I understand how you feel. It's completely normal to feel this way. Let's break this down into smaller steps. What is the biggest challenge you are facing right now?"
            };
            setMessages(prev => [...prev, response]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="chat-overlay">
            <div className="chat-window glass">
                <div className="chat-header">
                    <div className="bot-info">
                        <Bot size={24} color="var(--accent)" />
                        <div>
                            <h3>AI Counselor</h3>
                            <span className="status">Online</span>
                        </div>
                    </div>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </div>

                <div className="chat-body">
                    {messages.map(msg => (
                        <div key={msg.id} className={`message ${msg.sender}`}>
                            <div className="msg-content">{msg.text}</div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="message bot">
                            <div className="typing-indicator">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-area">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button className="send-btn" onClick={handleSend}><Send size={20} /></button>
                </div>
            </div>

            <style jsx>{`
        .chat-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(5px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        .chat-window {
          width: 90%;
          max-width: 500px;
          height: 80vh;
          background: #1e293b;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        }
        .chat-header {
          padding: 1rem;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .bot-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .status {
          font-size: 0.8rem;
          color: #4ade80;
        }
        .close-btn {
          background: none;
          color: var(--text-secondary);
        }
        .chat-body {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .message {
          display: flex;
          max-width: 80%;
        }
        .message.bot {
          align-self: flex-start;
        }
        .message.user {
          align-self: flex-end;
        }
        .msg-content {
          padding: 0.8rem 1rem;
          border-radius: 12px;
          font-size: 0.95rem;
        }
        .message.bot .msg-content {
          background: rgba(255,255,255,0.1);
          border-top-left-radius: 2px;
        }
        .message.user .msg-content {
          background: var(--primary);
          color: white;
          border-top-right-radius: 2px;
        }
        .typing-indicator span {
          display: inline-block;
          width: 6px;
          height: 6px;
          background: var(--text-secondary);
          border-radius: 50%;
          margin: 0 2px;
          animation: bounce 1s infinite;
        }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .chat-input-area {
          padding: 1rem;
          background: rgba(255,255,255,0.03);
          display: flex;
          gap: 0.5rem;
        }
        .chat-input-area input {
          flex: 1;
          background: rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-full);
          color: white;
          outline: none;
        }
        .send-btn {
          background: var(--primary);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
        </div>
    );
}
