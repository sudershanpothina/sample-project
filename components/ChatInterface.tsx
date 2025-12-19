
import React, { useState, useRef, useEffect } from 'react';
import { Message, AzureResource, ResourceType } from '../types';
import { sendMessageToMentor } from '../geminiService';

interface ChatInterfaceProps {
  onProvision: (res: AzureResource) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onProvision }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am your Azure Provisioning Mentor. I can help you architect and deploy resources safely. What would you like to build today?",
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

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const result = await sendMessageToMentor(input, messages);
    
    setIsTyping(false);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: result.text || "I apologize, but I couldn't generate a response. Let's try rephrasing that.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);

    // Check for simulated function calls
    if (result.functionCalls && result.functionCalls.length > 0) {
      const call = result.functionCalls[0];
      if (call.name === 'provisionAzureResource') {
        const { resourceName, resourceType, location } = call.args as any;
        
        // Add a notification that provisioning started
        const provisioningMsg: Message = {
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: `🔄 **SIMULATED ACTION**: I've initialized the deployment of \`${resourceName}\` (${resourceType}) in \`${location}\`. I'll add it to your dashboard now.`,
          timestamp: new Date(),
          status: 'provisioning'
        };
        
        setMessages(prev => [...prev, provisioningMsg]);

        // Simulate a resource addition to the dashboard
        onProvision({
          id: `new-${Date.now()}`,
          name: resourceName,
          type: (resourceType as ResourceType) || 'VM',
          location: location || 'East US',
          status: 'Creating',
          subscription: 'Enterprise Dev/Test',
          resourceGroup: 'rg-auto-provisioned',
          createdAt: new Date().toISOString().split('T')[0]
        });
      }
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50/30"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-bold border-2 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white border-blue-400' 
                  : 'bg-white text-slate-700 border-slate-200'
              }`}>
                {msg.role === 'user' ? 'U' : 'A'}
              </div>
              <div className={`p-4 rounded-2xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                  {msg.content}
                </div>
                <div className={`text-[10px] mt-2 font-medium ${
                  msg.role === 'user' ? 'text-blue-200' : 'text-slate-400'
                }`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[80%] items-center">
              <div className="w-9 h-9 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center animate-pulse">
                <i className="fa-solid fa-robot text-slate-400"></i>
              </div>
              <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none">
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t bg-white">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="E.g., Provision a B2s Linux VM in West Europe called my-worker-01"
            className="flex-1 bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-xl px-4 py-3 text-sm transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-5 py-3 rounded-xl transition-all shadow-md shadow-blue-200 flex items-center justify-center"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-400 mt-2 font-medium">
          Note: This is a mentor UI. Provisioning actions are simulated for demonstration.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
