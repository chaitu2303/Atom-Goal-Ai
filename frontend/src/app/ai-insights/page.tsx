'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageSquare, Send, Sparkles, Target } from 'lucide-react';

export default function AIInsightsPage() {
  const [inputText, setInputText] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { type: 'ai', text: 'Hello! I can help you with showing pending approvals, identifying employees behind targets, or summarizing progress.' }
  ]);
  const [loading, setLoading] = useState(false);

  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3Nzg5NTM4ODksInN1YiI6ImYyOTgxNTFhLTA1MzEtNGZkYi05Y2M4LTQyYWU0MDVkNWRjNiIsInJvbGUiOiJlbXBsb3llZSJ9.PBv26FPHWedl_F2JhbTTIzRK52raJAUh31ZAA3ibulI";

  const handleGenerate = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/v1/ai/generate-smart-goal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ prompt: inputText })
      });
      const data = await res.json();
      setAiOutput(data.result);
    } catch (error) {
      console.error("Failed to generate goal:", error);
      setAiOutput("Failed to generate goal. Is backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleChat = async () => {
    if (!chatMessage) return;
    setChatHistory([...chatHistory, { type: 'user', text: chatMessage }]);
    const messageToSend = chatMessage;
    setChatMessage('');
    
    try {
      const res = await fetch("http://localhost:8000/api/v1/ai/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message: messageToSend })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { type: 'ai', text: data.response }]);
    } catch (error) {
      console.error("Failed to chat:", error);
      setChatHistory(prev => [...prev, { type: 'ai', text: "Failed to connect to AI. Is backend running?" }]);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-stone-900 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 flex items-center gap-2">
          <Brain className="w-8 h-8 text-blue-600" /> AI Insights Hub
        </h1>
        <p className="text-stone-600 text-sm">Predictive analytics and smart goal generation.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chatbot */}
        <div className="lg:col-span-2 bg-white border border-sky-200 rounded-xl flex flex-col h-[600px] shadow-sm">
          <div className="p-4 border-b border-sky-100 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-stone-900">AI Assistant</h2>
          </div>
          
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {chatHistory.map((msg, index) => (
              <motion.div 
                key={index} 
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className={`${msg.type === 'user' ? 'bg-blue-600 text-white' : 'bg-sky-50 text-stone-800 border border-sky-100'} rounded-lg p-3 max-w-[80%] text-sm`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-4 border-t border-sky-100 flex gap-2">
            <input 
              type="text" 
              placeholder="Ask AI something..." 
              className="flex-1 bg-white border border-sky-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-400 transition-colors shadow-sm"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleChat()}
            />
            <button 
              onClick={handleChat}
              className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-white"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sidebar Generators */}
        <div className="space-y-6">
          {/* SMART Goal Generator */}
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <h2 className="font-semibold text-stone-900">SMART Goal Generator</h2>
            </div>
            <textarea 
              placeholder="Enter a simple goal (e.g., Improve sales)"
              className="w-full bg-white border border-sky-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400 transition-colors mb-3 h-20 shadow-sm"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-2 bg-gradient-to-r from-blue-600 to-sky-600 rounded-lg hover:from-blue-700 hover:to-sky-700 transition-all text-sm font-medium text-white disabled:opacity-50 shadow-sm"
            >
              {loading ? "Generating..." : "Convert to SMART Goal"}
            </button>
            
            {aiOutput && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-sky-50 border border-sky-100 rounded-lg text-xs text-stone-700 font-medium"
              >
                {aiOutput}
              </motion.div>
            )}
          </div>

          {/* Risk Prediction */}
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-red-600" />
              <h2 className="font-semibold text-stone-900">Predictive Risk Alerts</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center p-2 bg-red-50 border border-red-100 rounded-lg">
                <span className="text-red-600 font-semibold">High Risk</span>
                <span className="text-xs text-stone-500 font-medium">Customer Retention</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-yellow-50 border border-yellow-100 rounded-lg">
                <span className="text-yellow-700 font-semibold">Medium Risk</span>
                <span className="text-xs text-stone-500 font-medium">Sales Training</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
