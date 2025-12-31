
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, ShieldCheck, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { landlordPackContent } from '../../data/landlordPackContent';
import { useTranslation } from '../../context/LanguageContext';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const LandlordAssistant: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { language } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMap: Record<string, string> = {
        en: "Welcome to 8 Miles Estate. I'm your Asset Assistant. How can I help you optimize your Melbourne property today?",
        zh: "欢迎来到 8 Miles Estate。我是您的资产助手。今天我该如何帮您优化您的墨尔本房产？",
        vi: "Chào mừng bạn đến với 8 Miles Estate. Tôi là Trợ lý Tài sản của bạn. Tôi có thể giúp gì cho bạn hôm nay?",
        hi: "8 माइल्स एस्टेट में आपका स्वागत है। मैं आपका एसेट असिस्टेंट हूं। आज मैं आपकी संपत्ति को बेहतर बनाने में कैसे मदद कर सकता हूं?",
        el: "Καλώς ήρθατε στην 8 Miles Estate. Είμαι ο Βοηθός Περιουσίας σας. Πώς μπορώ να σας βοηθήσω σήμερα;"
      };
      setMessages([{ role: 'model', text: welcomeMap[language] || welcomeMap['en'] }]);
    }
  }, [language, messages.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || loading) return;

    const userMessage: Message = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemPrompt = `
        You are the "8 Miles Estate Asset Assistant". 
        Your context is based on the following Landlord Information Pack: ${JSON.stringify(landlordPackContent)}.
        Your current interaction language is ${language}. 
        IMPORTANT: You MUST respond in the language "${language}".
        If the language is "zh", respond in Simplified Chinese.
        If the language is "hi", respond in Hindi.
        If the language is "el", respond in Greek.
        If the language is "vi", respond in Vietnamese.
        Your tone is professional, strategic, and authoritative. 
        You represent 8 Miles Estate, a real estate firm in Melbourne.
        If asked about laws, mention Victorian (VIC) legislation.
        Keep answers concise and high-value.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: [{ text: textToSend }] }],
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "I apologize, I'm having trouble retrieving that insight right now." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Service temporarily unavailable. Please call 0431 982 828." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
             <div className="bg-brand-primary p-2 rounded-lg">
                <Sparkles size={20} className="text-white" />
             </div>
             <div>
                <h2 className="text-sm font-black uppercase tracking-widest leading-none">Asset AI Assistant</h2>
                <span className="text-[10px] text-brand-accent font-bold uppercase tracking-widest flex items-center gap-1 mt-1">
                   {language.toUpperCase()} Context Active
                </span>
             </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                m.role === 'user' 
                  ? 'bg-brand-primary text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
               <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3">
                  <Loader2 size={16} className="animate-spin text-brand-primary" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Processing...</span>
               </div>
            </div>
          )}
        </div>

        {/* Input area omitted for brevity, identical to original but responsive to lang */}
        <div className="p-6 bg-white border-t border-slate-100">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-3">
             <input 
               type="text" 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="Type your message..."
               className="flex-grow px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-primary text-sm"
             />
             <button 
               type="submit"
               disabled={!input.trim() || loading}
               className="bg-brand-primary text-white p-3 rounded-xl disabled:bg-slate-200"
             >
               <Send size={20} />
             </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LandlordAssistant;
