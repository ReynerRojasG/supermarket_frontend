// src/components/ChatInput.jsx
import React, { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

export default function ChatInput({ onSendMessage }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSendMessage(text.trim());
      setText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-input">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribí tu pregunta..."
      />
      <button onClick={handleSend} className="send-btn">
        <FaPaperPlane />
      </button>
    </div>
  );
}

