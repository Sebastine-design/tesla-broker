import React, { useState, useRef, useEffect } from 'react';

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "👋 Welcome to Tesla Broker! I'm here to help. Which model are you interested in?" }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  function botReply(userText) {
    const t = userText.toLowerCase();
    if (t.includes('price') || t.includes('cost') || t.includes('how much'))
      return "Our Teslas range from $40,240 (Model 3) to $200,000 (Roadster). Which one caught your eye?";
    if (t.includes('test drive') || t.includes('drive'))
      return "Great! I can book a test drive for you. Just head to the Contact section and fill the form, or tell me your name and email here.";
    if (t.includes('model s') || t.includes('model 3') || t.includes('model x') || t.includes('model y') || t.includes('cybertruck') || t.includes('roadster'))
      return "Excellent choice! That's a fantastic vehicle. Would you like to book a test drive or know more about financing?";
    if (t.includes('finance') || t.includes('payment') || t.includes('loan'))
      return "We offer flexible financing options with competitive rates. A Tesla advisor can walk you through the details — shall I arrange a callback?";
    if (t.includes('hello') || t.includes('hi') || t.includes('hey'))
      return "Hello! 😊 Looking for your perfect Tesla today? I can help with models, pricing, or test drives.";
    if (t.includes('thank'))
      return "You're welcome! A Tesla advisor will follow up shortly. Anything else I can help with? 🚗";
    return "Thanks for your message! A Tesla advisor will be with you shortly. In the meantime, feel free to browse our models above. 🚗";
  }

  function send() {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    const reply = { from: 'bot', text: botReply(input) };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTimeout(() => setMessages(prev => [...prev, reply]), 800);
  }

  function handleKey(e) {
    if (e.key === 'Enter') send();
  }

  return (
    <div style={{position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000, fontFamily: "'Segoe UI', sans-serif"}}>

      {open && (
        <div style={{
          width: '340px',
          maxWidth: 'calc(100vw - 48px)',
          height: '460px',
          background: '#111',
          borderRadius: '16px',
          border: '1px solid #2a2a2a',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          marginBottom: '16px',
          animation: 'chatPop 0.3s ease'
        }}>
          {/* Header */}
          <div style={{background: 'linear-gradient(135deg, #e31937, #b01329)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px'}}>
            <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px'}}>🚗</div>
            <div>
              <p style={{color: 'white', fontWeight: '800', fontSize: '15px', margin: 0}}>Tesla Broker</p>
              <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '12px', margin: 0}}>
                <span style={{display: 'inline-block', width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%', marginRight: '6px'}}></span>
                Online now
              </p>
            </div>
          </div>

          {/* Messages */}
          <div style={{flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px'}}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: m.from === 'user' ? '#e31937' : '#1f1f1f',
                color: 'white',
                padding: '10px 14px',
                borderRadius: m.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                fontSize: '14px',
                lineHeight: '1.5'
              }}>{m.text}</div>
            ))}
            <div ref={endRef}></div>
          </div>

          {/* Input */}
          <div style={{padding: '12px', borderTop: '1px solid #2a2a2a', display: 'flex', gap: '8px'}}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a message..."
              style={{flex: 1, padding: '12px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px', outline: 'none'}}
            />
            <button onClick={send} style={{background: '#e31937', border: 'none', color: 'white', width: '44px', borderRadius: '8px', cursor: 'pointer', fontSize: '18px'}}>➤</button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button onClick={() => setOpen(!open)} style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #e31937, #b01329)',
        border: 'none',
        color: 'white',
        fontSize: '26px',
        cursor: 'pointer',
        boxShadow: '0 8px 24px rgba(227,25,55,0.5)',
        marginLeft: 'auto',
        display: 'block'
      }}>{open ? '✕' : '💬'}</button>

      <style>{`
        @keyframes chatPop {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

export default ChatWidget;