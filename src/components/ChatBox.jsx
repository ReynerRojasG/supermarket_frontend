// src/components/ChatBox.jsx
import React, { useState } from 'react';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import '../ChatBox.css';

export default function ChatBox({ onSendMessage, messages }) {
  return (
    <div className="chat-box">
      <ChatMessages messages={messages} />
      <ChatInput onSendMessage={onSendMessage} />
    </div>
  );
}
