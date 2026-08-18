import React, { useState } from 'react';

function ChatbotPage() {
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Ask me about courses, scholarships, colleges, or jobs.' }]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { from: 'user', text: input }]);
    setMessages((prev) => [...prev, { from: 'bot', text: 'I can help with that. Try a specific question such as which course fits my marks.' }]);
    setInput('');
  };

  return (
    <div style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
      <h2>AI Career Chatbot</h2>
      <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', minHeight: '240px', background: '#f8fafc' }}>
        {messages.map((msg, idx) => (
          <p key={idx}><strong>{msg.from === 'bot' ? 'Bot' : 'You'}:</strong> {msg.text}</p>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} style={styles.input} placeholder="Ask a career question" />
        <button onClick={sendMessage} style={styles.button}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  input: { flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' },
  button: { padding: '10px 12px', border: 'none', borderRadius: '8px', background: '#2563eb', color: 'white', cursor: 'pointer' },
};

export default ChatbotPage;
