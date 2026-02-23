import React, { useState, useEffect, useRef } from 'react';
import { Message, LeadData } from '../types';
import { sendMessageToTay, submitLead } from '../services/api';
import LeadForm from './LeadForm';
import { MessageSquare, X, Bot, Loader2, ArrowRight } from 'lucide-react';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello. I am Tay, the official assistant for Noble Services Inc. How can I assist you with information about our services today?',
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await sendMessageToTay(inputValue, sessionId);

      if (response.success && response.data) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.data!.message,
          timestamp: Date.now()
        }]);

        if (response.data.showLeadForm) {
          setShowLeadForm(true);
        }
      } else {
        throw new Error(response.error || 'Connection error');
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I am experiencing technical difficulties. Please contact Noble Services directly at our main office.',
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLeadSubmit = async (data: LeadData) => {
    try {
      const result = await submitLead(data);
      if (result.success) {
        setShowLeadForm(false);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Thank you. Your details have been submitted to our team. Someone will contact you shortly.',
          timestamp: Date.now()
        }]);
      }
    } catch (err) {
      alert("Failed to submit inquiry. Please try again later.");
    }
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-28 sm:right-6 z-50 bg-white w-full h-full sm:w-[380px] sm:h-[550px] sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300 pointer-events-auto">
          {/* Header */}
          <div className="bg-[#0d1522] border-b border-brand-gold/10 text-white p-4 flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-[40px] pointer-events-none"></div>
            <div className="flex items-center space-x-3 relative z-10">
              <div className="w-8 h-8 bg-brand-gold text-brand-navy rounded-full flex items-center justify-center font-bold text-sm">T</div>
              <div>
                <h3 className="font-bold text-sm">Tay Assistant</h3>
                <p className="text-[10px] text-white/50 uppercase tracking-widest">Noble Services Inc.</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/50 hover:text-white transition relative z-10"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-white/30">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${m.role === 'user'
                  ? 'bg-brand-navy text-white rounded-br-none'
                  : 'bg-white text-brand-navy border border-gray-100 shadow-sm rounded-bl-none'
                  }`}>
                  {m.role === 'assistant' && (
                    <Bot size={16} className="inline-block mr-2 align-middle text-brand-gold" />
                  )}
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-brand-gold/10 p-3 rounded-xl shadow-sm flex space-x-1">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Lead Form Overlay */}
          {showLeadForm && (
            <div className="absolute inset-0 bg-[#0a101a]/95 backdrop-blur-md z-10 p-8 flex flex-col justify-center animate-in fade-in duration-300">
              <div className="mb-8 text-center">
                <h4 className="text-3xl font-black font-serif text-white mb-3">
                  Initiate <span className="text-brand-gold">Dialogue</span>.
                </h4>
                <p className="text-sm text-white/50 font-light max-w-[240px] mx-auto leading-relaxed">
                  Provide your operational details to connect with our technical representatives.
                </p>
              </div>
              <LeadForm onSubmit={handleLeadSubmit} onCancel={() => setShowLeadForm(false)} />
            </div>
          )}

          {/* Input */}
          {!showLeadForm && (
            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-brand-gold/10 flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 bg-brand-white/50 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-brand-navy outline-none"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-brand-navy text-white p-2.5 rounded-full hover:bg-brand-gold hover:text-brand-navy disabled:opacity-50 transition-colors shadow-md flex items-center justify-center"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 bg-brand-navy text-white rounded-full items-center justify-center shadow-[0_10px_40px_rgba(29,45,68,0.4)] hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 border border-brand-gold/20 backdrop-blur-sm group ${isOpen ? 'hidden sm:flex' : 'flex'}`}
      >
        {/* Pulsating God-Level Effect */}
        {!isOpen && (
          <>
            <div className="absolute inset-0 rounded-full bg-brand-gold animate-ping opacity-20"></div>
            <div className="absolute inset-0 rounded-full bg-brand-gold/20 animate-pulse blur-md"></div>
          </>
        )}

        <div className="relative z-10">
          {isOpen ? (
            <X size={26} />
          ) : (
            <MessageSquare size={26} />
          )}
        </div>
      </button>
    </>
  );
};

export default ChatWidget;
