import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Sparkles,
  Send,
  Bot,
  User,
  X,
  ExternalLink,
  ChevronRight,
  RefreshCw,
  Copy,
  Check,
  Briefcase,
  Layers,
  Flame,
  HelpCircle,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { Opportunity, StudentProfile } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: number;
  matchedOpportunityIds?: string[];
  relatedSkills?: string[];
  suggestedQuestions?: string[];
}

interface AIChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentProfile?: StudentProfile;
  opportunities?: Opportunity[];
  onSelectOpportunity?: (opp: Opportunity) => void;
  isFloating?: boolean;
}

const INITIAL_PROMPTS = [
  'What are the best internships for my branch and semester?',
  'How do I make my CV pass ATS filters for top tech companies?',
  'Give me a step-by-step career roadmap for Semester 4 to 8',
  'Which high-demand skills should I learn this month?',
  'What hackathons or coding challenges are currently open?'
];

export const AIChatbotModal: React.FC<AIChatbotModalProps> = ({
  isOpen,
  onClose,
  studentProfile,
  opportunities = [],
  onSelectOpportunity,
  isFloating = false
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: `Hello **${studentProfile?.name || 'Student'}**! 👋 I am your **UniMatch AI Career & Opportunity Mentor**.\n\nYou can ask me **any doubt or query**:\n• Internships, hackathons & research programs\n• Course roadmaps across CSE, ECE, Mech, Civil, Biotech, MBA & Design\n• Resume optimization & ATS keyword gaps\n• Technical interview preparation & project ideas\n\nWhat would you like guidance on today?`,
      timestamp: Date.now(),
      suggestedQuestions: INITIAL_PROMPTS.slice(0, 3)
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || inputText).trim();
    if (!messageContent || isLoading) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: messageContent,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageContent,
          history: messages.slice(-6).map(m => ({ sender: m.sender, text: m.text })),
          studentContext: studentProfile
            ? {
                branch: studentProfile.branch,
                semester: studentProfile.semester,
                targetRoles: studentProfile.targetRoles,
                skills: studentProfile.skills
              }
            : undefined
        })
      });

      if (response.ok) {
        const data = await response.json();
        const aiResponse: Message = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply,
          timestamp: Date.now(),
          matchedOpportunityIds: data.matchedOpportunityIds,
          relatedSkills: data.relatedSkills,
          suggestedQuestions: data.suggestedQuestions
        };
        setMessages(prev => [...prev, aiResponse]);
      } else {
        throw new Error('API failed');
      }
    } catch (err) {
      console.error(err);
      const fallbackAi: Message = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: `I'm analyzing your request. Based on your current profile in **${studentProfile?.branch || 'Engineering'} (Semester ${studentProfile?.semester || 4})**, focusing on high-demand skills like Python, Data Structures, and cloud deployments will yield the highest return for upcoming summer internship cycles.\n\nCheck out the **CV Analysis** and **Course Roadmaps** tabs for structured guidance!`,
        timestamp: Date.now(),
        suggestedQuestions: ['Show me open internships', 'How do I optimize my resume?']
      };
      setMessages(prev => [...prev, fallbackAi]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyMessage = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      id="ai-chatbot-overlay"
      className={
        isFloating
          ? "fixed bottom-6 right-6 z-50 flex flex-col items-end animate-in fade-in slide-in-from-bottom-5"
          : "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in"
      }
    >
      <div
        id="ai-chatbot-container"
        className={`bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden transition-all duration-300 ${
          isFloating
            ? 'w-[380px] sm:w-[440px] h-[600px] max-h-[85vh]'
            : isExpanded
            ? 'w-full h-[95vh] max-w-5xl'
            : 'w-full max-w-2xl h-[82vh] max-h-[750px]'
        }`}
      >
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 px-5 py-4 text-white flex items-center justify-between border-b border-indigo-900/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-tight">UniMatch AI Assistant</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online
                </span>
              </div>
              <p className="text-[11px] text-slate-300">Ask any doubt • 24/7 Career & Skill Mentor</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {!isFloating && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title={isExpanded ? 'Minimize view' : 'Expand full-screen'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            )}
            <button
              id="close-ai-chat-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-slate-50/60">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-xs relative group ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                  }`}
                >
                  {/* Message Content */}
                  <div className="whitespace-pre-wrap font-sans space-y-2">
                    {msg.text.split('\n').map((line, i) => {
                      if (line.startsWith('### ')) {
                        return <h4 key={i} className="font-bold text-sm text-slate-900 mt-2">{line.replace('### ', '')}</h4>;
                      }
                      if (line.startsWith('• ')) {
                        return <div key={i} className="pl-2 border-l-2 border-indigo-300 my-0.5">{line}</div>;
                      }
                      return <p key={i}>{line}</p>;
                    })}
                  </div>

                  {/* Matched Opportunity Cards if any */}
                  {msg.matchedOpportunityIds && msg.matchedOpportunityIds.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Direct Opportunity Matches:
                      </span>
                      <div className="space-y-1.5">
                        {msg.matchedOpportunityIds.map((id) => {
                          const opp = opportunities.find(o => o.id === id);
                          if (!opp) return null;
                          return (
                            <div
                              key={id}
                              onClick={() => {
                                if (onSelectOpportunity) onSelectOpportunity(opp);
                                onClose();
                              }}
                              className="p-2 rounded-xl bg-indigo-50/80 hover:bg-indigo-100/80 border border-indigo-100 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                            >
                              <div className="truncate">
                                <div className="font-bold text-indigo-950 truncate">{opp.title}</div>
                                <div className="text-[10px] text-slate-500 truncate">{opp.organization} • {opp.stipendOrPrize}</div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-indigo-600 shrink-0" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Copy Button */}
                  <button
                    onClick={() => copyMessage(msg.text, msg.id)}
                    className={`absolute bottom-2 right-2 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity ${
                      isUser ? 'hover:bg-indigo-700 text-indigo-200' : 'hover:bg-slate-100 text-slate-400'
                    }`}
                    title="Copy message"
                  >
                    {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 items-start animate-in fade-in">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-white border border-slate-200 p-3.5 rounded-2xl rounded-tl-none text-xs text-slate-500 flex items-center gap-2 shadow-xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                <span>UniMatch AI is thinking and formulating guidance...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-500" /> Quick:
          </span>
          {INITIAL_PROMPTS.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 whitespace-nowrap transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message Input Box */}
        <div className="p-3.5 sm:p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="ai-chatbot-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask any question, doubt, roadmap, or opportunity query..."
              className="flex-1 p-3 rounded-2xl border border-slate-300 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder:text-slate-400"
            />
            <button
              id="ai-chat-send-btn"
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 transition-all disabled:opacity-50 cursor-pointer"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
