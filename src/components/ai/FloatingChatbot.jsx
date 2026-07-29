import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, Maximize2, Minimize2 } from 'lucide-react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { getAiResponse } from '../../services/aiService';

const robotStyles = `
  .robo-container {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .robo-head {
    position: relative;
    width: 22px;
    height: 18px;
    border: 2px solid currentColor;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    background: transparent;
    transition: all 0.3s ease;
  }
  .robo-antenna {
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 4px;
    background: currentColor;
  }
  .robo-antenna::before {
    content: '';
    position: absolute;
    top: -3px;
    left: -1px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
  }
  .robo-ears {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: calc(100% + 8px);
    height: 6px;
    border-left: 2px solid currentColor;
    border-right: 2px solid currentColor;
    left: -4px;
    border-radius: 1px;
  }
  .robo-eye {
    position: absolute;
    top: 4px;
    width: 4px;
    height: 4px;
    background: currentColor;
    border-radius: 50%;
    animation: robo-blink 4s infinite;
    transition: all 0.2s ease;
  }
  .robo-eye.left { left: 3px; }
  .robo-eye.right { right: 3px; }
  
  /* Emotions */
  .robo-head.thinking .robo-eye {
    transform: scaleY(0.3);
    animation: none;
  }
  .robo-head.thinking .robo-eye.left { transform: scaleY(0.3) translateX(-1px); }
  .robo-head.thinking .robo-eye.right { transform: scaleY(0.3) translateX(1px); }

  .robo-head.happy .robo-eye {
    height: 2px;
    border-radius: 2px 2px 0 0;
    transform: translateY(-1px);
    animation: none;
  }
  
  .robo-mouth {
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 8px;
    height: 4px;
    background: currentColor;
    border-radius: 0 0 4px 4px; /* default smile */
    transition: all 0.2s ease;
  }
  .robo-head.happy .robo-mouth {
    width: 10px;
    height: 5px;
    border-radius: 0 0 5px 5px; /* bigger smile */
  }
  .robo-head.thinking .robo-mouth {
    width: 4px;
    height: 2px;
    border-radius: 50%; /* concentrated dot */
  }

  @keyframes robo-blink {
    0%, 95%, 98% { transform: scaleY(1); }
    96%, 97% { transform: scaleY(0.1); }
  }

  .markdown-body {
    line-height: 1.5;
  }
  .markdown-body p {
    margin-bottom: 0.75rem;
  }
  .markdown-body p:last-child {
    margin-bottom: 0;
  }
  .markdown-body ul {
    margin-left: 1.25rem;
    margin-bottom: 0.75rem;
    list-style-type: disc;
  }
  .markdown-body ol {
    margin-left: 1.25rem;
    margin-bottom: 0.75rem;
    list-style-type: decimal;
  }
  .markdown-body li {
    margin-bottom: 0.25rem;
  }
  .markdown-body strong {
    color: var(--color-primary-glow);
    font-weight: 700;
  }
  .markdown-body code {
    background: rgba(255,255,255,0.1);
    padding: 0.1rem 0.3rem;
    border-radius: 4px;
    font-family: var(--font-mono);
    font-size: 0.9em;
  }
`;

const AnimatedBotIcon = ({ state = 'idle', size = 24 }) => (
  <div className="robo-container" style={{ width: size, height: size }}>
    <style>{robotStyles}</style>
    <div className={`robo-head ${state}`}>
      <div className="robo-antenna" />
      <div className="robo-ears" />
      <div className="robo-eye left" />
      <div className="robo-eye right" />
      <div className="robo-mouth" />
    </div>
  </div>
);

const TypewriterText = ({ text, isTyping }) => {
  const [displayedText, setDisplayedText] = useState(isTyping ? '' : text);

  useEffect(() => {
    if (!isTyping) {
      setDisplayedText(text);
      return;
    }
    
    setDisplayedText('');
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, currentIndex + 1));
      currentIndex++;
      if (currentIndex >= text.length) {
        clearInterval(intervalId);
      }
    }, 15);

    return () => clearInterval(intervalId);
  }, [text, isTyping]);

  const rawHtml = marked.parse(displayedText);
  const cleanHtml = DOMPurify.sanitize(rawHtml);

  return <div className="markdown-body" dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
};

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hi! I'm Rahul's AI assistant. Ask me anything about his projects, skills, or experience!", isTyping: false }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [botEmotion, setBotEmotion] = useState('idle'); // idle, thinking, happy
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);
    setBotEmotion('thinking');

    try {
      const response = await getAiResponse(userMsg, messages);
      setMessages(prev => [...prev, { role: 'model', text: response, isTyping: true }]);
      setBotEmotion('happy');
      // Revert to idle after 3 seconds of happiness
      setTimeout(() => {
        setBotEmotion(current => current === 'happy' ? 'idle' : current);
      }, 3000);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Oops, something went wrong while thinking.", isTyping: true }]);
      setBotEmotion('idle');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
      {/* Chat Window */}
      {isOpen && (
        <div className="glass" style={{ 
          marginBottom: '16px', 
          width: isExpanded ? '90vw' : '350px', 
          maxWidth: isExpanded ? '1000px' : 'calc(100vw - 48px)',
          height: isExpanded ? '85vh' : '500px', 
          maxHeight: isExpanded ? '90vh' : '70vh',
          display: 'flex', 
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          {/* Header */}
          <div style={{ 
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
            padding: '16px', borderBottom: '1px solid var(--color-border)',
            background: 'rgba(0,0,0,0.4)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
              <AnimatedBotIcon state={botEmotion} size={24} />
              <h3 style={{ margin: 0, fontSize: '15px', color: 'var(--color-text)', fontFamily: 'var(--font-sans)' }}>
                Rahul's AI Assistant
              </h3>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                title={isExpanded ? "Minimize" : "Maximize"}
              >
                {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div style={{ 
            flex: 1, overflowY: 'auto', padding: '16px', 
            display: 'flex', flexDirection: 'column', gap: '16px' 
          }}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                style={{
                  display: 'flex', gap: '12px', maxWidth: '85%',
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
                }}
              >
                <div style={{
                  flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: msg.role === 'user' ? 'var(--color-accent)' : 'var(--color-primary)',
                  color: 'var(--color-bg)'
                }}>
                  {msg.role === 'user' ? <User size={16} /> : <AnimatedBotIcon state="idle" size={16} />}
                </div>
                <div style={{
                  padding: '12px', fontSize: '13px', fontFamily: 'var(--font-mono)',
                  borderRadius: '12px',
                  borderTopLeftRadius: msg.role === 'model' ? '2px' : '12px',
                  borderTopRightRadius: msg.role === 'user' ? '2px' : '12px',
                  background: msg.role === 'user' ? 'var(--color-accent)' : 'rgba(0,0,0,0.5)',
                  color: msg.role === 'user' ? 'var(--color-bg)' : 'var(--color-text)',
                  border: msg.role === 'model' ? '1px solid var(--color-border)' : 'none',
                  whiteSpace: 'pre-wrap', wordBreak: 'break-word'
                }}>
                  {msg.role === 'model' ? (
                    <TypewriterText text={msg.text} isTyping={msg.isTyping} />
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div style={{ display: 'flex', gap: '12px', maxWidth: '85%', alignSelf: 'flex-start' }}>
                <div style={{
                  flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'var(--color-primary)', color: 'var(--color-bg)'
                }}>
                  <AnimatedBotIcon state="thinking" size={16} />
                </div>
                <div style={{
                  padding: '12px', fontSize: '13px', borderRadius: '12px', borderTopLeftRadius: '2px',
                  background: 'rgba(0,0,0,0.5)', color: 'var(--color-text-muted)',
                  border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '8px'
                }}>
                  <Loader2 size={16} className="animate-spin" /> Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form 
            onSubmit={handleSend} 
            style={{ 
              padding: '12px', borderTop: '1px solid var(--color-border)', 
              display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.4)' 
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my projects..."
              disabled={isLoading}
              style={{
                flex: 1, padding: '10px 16px', borderRadius: '20px',
                background: 'rgba(0,0,0,0.5)', border: '1px solid var(--color-border)',
                color: 'var(--color-text)', fontFamily: 'var(--font-mono)', fontSize: '13px',
                outline: 'none'
              }}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="btn-primary"
              style={{ padding: '0', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-primary glow-border"
        style={{ 
          width: '56px', height: '56px', borderRadius: '50%', 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 0, boxShadow: 'var(--glow-lg)',
          marginTop: '8px'
        }}
        aria-label="Toggle AI Chat"
      >
        {isOpen ? <X size={24} /> : <AnimatedBotIcon state={botEmotion} size={28} />}
      </button>
    </div>
  );
};

export default FloatingChatbot;
