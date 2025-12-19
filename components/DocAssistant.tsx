
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { queryInternalDocs } from '../geminiService';

const DocAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'doc-welcome',
      role: 'assistant',
      content: "Welcome to the Enterprise Internal Docs Assistant. I can help you find specific naming conventions, security standards, and cost policies for our Azure environment. What can I help you find today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await queryInternalDocs(input, messages);
    
    setIsTyping(false);
    
    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response.text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, assistantMsg]);
  };

  const docSources = [
    { title: 'Naming Standards v2.1', date: 'Oct 2023', icon: 'fa-tag', color: 'text-amber-600 bg-amber-50' },
    { title: 'Security Framework', date: 'Jan 2024', icon: 'fa-shield-halved', color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Cost Policies', date: 'Dec 2023', icon: 'fa-piggy-bank', color: 'text-indigo-600 bg-indigo-50' },
    { title: 'DR/BCP Strategy', date: 'Mar 2024', icon: 'fa-house-signal', color: 'text-rose-600 bg-rose-50' },
  ];

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Knowledge Base Sidebar */}
      <div className="w-full lg:w-80 shrink-0 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-layer-group text-blue-600"></i>
            Knowledge Sources
          </h3>
          <div className="space-y-3">
            {docSources.map((doc, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-slate-100 hover:bg-slate-50 transition-all cursor-default group">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${doc.color}`}>
                  <i className={`fa-solid ${doc.icon}`}></i>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-700 truncate">{doc.title}</p>
                  <p className="text-[10px] text-slate-400 font-medium">Updated: {doc.date}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 text-sm font-semibold text-blue-600 border border-blue-100 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
            Browse All Docs
          </button>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-900/20">
          <i className="fa-solid fa-lightbulb text-2xl mb-3 text-indigo-200"></i>
          <h4 className="font-bold mb-2">Did you know?</h4>
          <p className="text-sm text-indigo-100 leading-relaxed">
            All internal naming standards were updated last month to support multi-cloud tags. Ask me about the new tagging policy!
          </p>
        </div>
      </div>

      {/* Main Doc Chat Interface */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden min-w-0">
        <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-magnifying-glass-doc"></i>
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Documentation Assistant</h2>
              <p className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                INDEXED & READY
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <i className="fa-solid fa-print"></i>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <i className="fa-solid fa-share-nodes"></i>
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50/30">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-bold border shadow-sm ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-white text-slate-700 border-slate-200'
                }`}>
                  {msg.role === 'user' ? 'U' : 'D'}
                </div>
                <div className={`p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                }`}>
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap doc-content">
                    {msg.content}
                  </div>
                  <div className={`text-[10px] mt-2 font-medium ${msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-[80%] items-center">
                <div className="w-9 h-9 bg-indigo-50 border-2 border-indigo-100 rounded-full flex items-center justify-center animate-pulse">
                  <i className="fa-solid fa-microchip text-indigo-400"></i>
                </div>
                <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce delay-150"></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-white">
          <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="E.g., What is our naming standard for Storage Accounts?"
              className="flex-1 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent rounded-xl px-4 py-3 text-sm transition-all outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-5 py-3 rounded-xl transition-all shadow-md shadow-indigo-200 flex items-center justify-center"
            >
              <i className="fa-solid fa-search"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DocAssistant;
