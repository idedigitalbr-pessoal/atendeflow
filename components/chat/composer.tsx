"use client";

import { useState, useRef, useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, 
  Send, 
  Smile, 
  Paperclip, 
  Mic, 
  Zap, 
  X, 
  User, 
  Bot,
  Type,
  FileIcon,
  Search,
  Check,
  MoreVertical,
  Volume2,
  Sparkles,
  FileText,
  ListTodo,
  TrendingUp
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useNotificationStore } from "@/hooks/use-notifications";
import { motion, AnimatePresence } from "motion/react";

const agents = [
  { id: "1", name: "Alice Silva", avatar: "AS" },
  { id: "2", name: "João Paulo", avatar: "JP" },
  { id: "3", name: "Maria Eduarda", avatar: "ME" },
  { id: "4", name: "Carlos Lima", avatar: "CL" },
];

const emojis = ["😊", "👍", "❤️", "🙌", "🔥", "✨", "🤔", "✅", "💡", "🚀", "📢", "💬"];

interface ChatComposerProps {
  onSend: (message: string, type: "text" | "audio" | "file", attachments?: any[]) => void;
  customerName: string;
}

export function ChatComposer({ onSend, customerName }: ChatComposerProps) {
  const [message, setMessage] = useState("");
  const [isMentioning, setIsMentioning] = useState(false);
  const [mentionSearch, setMentionSearch] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { playNotificationSound } = useNotificationStore();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === "@") {
      setIsMentioning(true);
    }
  };

  const handleSend = () => {
    if (message.trim() === "" && attachments.length === 0) return;
    
    // Check if it's a mention note
    const isInternal = message.startsWith("@");
    
    onSend(message, "text", attachments);
    
    if (isInternal) {
      playNotificationSound("newMention");
    }
    
    setMessage("");
    setAttachments([]);
    setIsMentioning(false);
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
  };

  const stopRecording = (send = true) => {
    if (send) {
      onSend("Áudio gravado (simulação)", "audio");
      playNotificationSound("newMessage");
    }
    setIsRecording(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const getAiSuggestions = async () => {
    setIsAiLoading(true);
    try {
      const response = await fetch("/api/ai/suggest", {
        method: "POST",
        body: JSON.stringify({ 
          history: [], 
          context: { customer: customerName } 
        }),
      });
      const data = await response.json();
      setAiSuggestions(data.suggestions);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* AI Intelligence Shortcuts */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
         <Button 
            variant="outline" 
            size="sm" 
            onClick={getAiSuggestions}
            disabled={isAiLoading}
            className="h-8 bg-indigo-50/50 border-indigo-100 text-indigo-600 font-bold text-[9px] uppercase tracking-wider gap-2 hover:bg-indigo-100"
         >
            <Sparkles className="w-3 h-3" /> Sugerir Resposta
         </Button>
         <Button 
            variant="outline" 
            size="sm" 
            className="h-8 bg-slate-50 border-slate-200 text-slate-500 font-bold text-[9px] uppercase tracking-wider gap-2 hover:bg-slate-100 hover:text-slate-900"
         >
            <FileText className="w-3 h-3" /> Resumir
         </Button>
         <Button 
            variant="outline" 
            size="sm" 
            className="h-8 bg-slate-50 border-slate-200 text-slate-500 font-bold text-[9px] uppercase tracking-wider gap-2 hover:bg-slate-100 hover:text-slate-900"
         >
            <TrendingUp className="w-3 h-3" /> Classificar
         </Button>
         <Button 
            variant="outline" 
            size="sm" 
            className="h-8 bg-slate-50 border-slate-200 text-slate-500 font-bold text-[9px] uppercase tracking-wider gap-2 hover:bg-slate-100 hover:text-slate-900"
         >
            <ListTodo className="w-3 h-3" /> Criar Tarefa
         </Button>
      </div>

      {/* AI Suggestions Bar */}
      <AnimatePresence>
        {(aiSuggestions.length > 0 || isAiLoading) && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
          >
            <div className="flex items-center gap-2 px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 shrink-0">
               <Bot className="w-3.5 h-3.5" />
               <span className="text-[10px] font-bold uppercase tracking-wider">IA Insights:</span>
            </div>
            {isAiLoading ? (
              <div className="text-[10px] font-medium text-slate-400 animate-pulse">Gerando sugestões inteligentes...</div>
            ) : (
              aiSuggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setMessage(s)}
                  className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-all shadow-sm whitespace-nowrap"
                >
                  {s}
                </button>
              ))
            )}
            {!isAiLoading && (
              <button 
                onClick={() => setAiSuggestions([])}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Attachments Preview */}
      <AnimatePresence>
        {attachments.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-wrap gap-2 p-2 bg-slate-50 border border-slate-100 rounded-xl"
          >
            {attachments.map((file, i) => (
              <div key={i} className="group relative w-16 h-16 rounded-lg bg-white border border-slate-200 flex flex-col items-center justify-center p-1">
                 <FileIcon className="w-6 h-6 text-slate-400" />
                 <span className="text-[8px] font-bold text-slate-500 truncate w-full text-center mt-1">{file.name}</span>
                 <button 
                  onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))}
                  className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white rounded-full p-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                 >
                    <X className="w-3 h-3" />
                 </button>
              </div>
            ))}
            <label className="w-16 h-16 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition-all">
              <Plus className="w-5 h-5 text-slate-400" />
              <input 
                type="file" 
                multiple 
                hidden 
                onChange={(e) => {
                  if (e.target.files) {
                    setAttachments(prev => [...prev, ...Array.from(e.target.files!)]);
                  }
                }} 
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn(
        "relative rounded-2xl border transition-all duration-300",
        isRecording ? "bg-rose-50 border-rose-200 py-2 px-4 shadow-inner" : "bg-white border-slate-200 shadow-sm focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-400/10"
      )}>
        {isRecording ? (
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
              <span className="font-mono font-bold text-slate-700 text-lg">{formatTime(recordingTime)}</span>
              <p className="text-xs font-bold text-rose-600 uppercase tracking-widest ml-4">Gravando Mensagem...</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => stopRecording(false)}
                className="text-slate-500 hover:text-rose-600 font-bold uppercase text-[10px]"
              >
                Cancelar
              </Button>
              <Button 
                onClick={() => stopRecording(true)}
                className="bg-rose-500 hover:bg-rose-600 h-10 w-10 rounded-full"
              >
                <Check className="w-5 h-5" />
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Mention Popover Logic */}
            <AnimatePresence>
              {isMentioning && (
                <div className="absolute bottom-full left-0 mb-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-20">
                  <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mencionar Equipe</span>
                    <button onClick={() => setIsMentioning(false)}><X className="w-3 h-3 text-slate-400" /></button>
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    {agents.map(agent => (
                      <button
                        key={agent.id}
                        className="w-full p-3 flex items-center gap-3 hover:bg-indigo-50 transition-colors text-left"
                        onClick={() => {
                          setMessage(prev => prev + agent.name + " ");
                          setIsMentioning(false);
                          textareaRef.current?.focus();
                        }}
                      >
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">
                          {agent.avatar}
                        </div>
                        <span className="text-sm font-bold text-slate-700">{agent.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </AnimatePresence>

            <div className="flex items-end p-2 gap-2">
              <div className="flex flex-col gap-1">
                <Popover>
                  <PopoverTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-9 w-9 text-slate-400 hover:text-slate-600")}>
                    <Smile className="w-5 h-5" />
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-2 grid grid-cols-4 gap-1">
                    {emojis.map(e => (
                      <button 
                        key={e} 
                        onClick={() => setMessage(prev => prev + e)}
                        className="p-2 text-xl hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        {e}
                      </button>
                    ))}
                  </PopoverContent>
                </Popover>
                <label className="h-9 w-9 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer transition-colors">
                   <Paperclip className="w-5 h-5" />
                   <input 
                    type="file" 
                    multiple 
                    hidden 
                    onChange={(e) => {
                      if (e.target.files) {
                        setAttachments(prev => [...prev, ...Array.from(e.target.files!)]);
                      }
                    }} 
                   />
                </label>
              </div>

              <div className="flex-1 min-h-[44px] flex items-center">
                <Textarea 
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (e.target.value.endsWith("@")) setIsMentioning(true);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Escreva uma mensagem..."
                  className="min-h-[44px] max-h-32 border-none shadow-none focus-visible:ring-0 resize-none py-3 text-sm leading-relaxed scrollbar-none"
                />
              </div>

              <div className="flex items-center gap-1 self-center">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={getAiSuggestions}
                  disabled={isAiLoading}
                  className="h-10 w-10 text-indigo-500 hover:bg-indigo-50"
                >
                  <Zap className={cn("w-5 h-5", isAiLoading && "animate-pulse")} />
                </Button>
                
                {message.trim().length === 0 && attachments.length === 0 ? (
                  <Button 
                    size="icon" 
                    onClick={startRecording}
                    className="h-11 w-11 rounded-xl bg-slate-900 shadow-lg shadow-slate-900/10 active:scale-95 transition-all"
                  >
                    <Mic className="w-5 h-5" />
                  </Button>
                ) : (
                  <Button 
                    size="icon" 
                    onClick={handleSend}
                    className="h-11 w-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/10 active:scale-95 transition-all"
                  >
                    <Send className="w-5 h-5 ml-0.5" />
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
      
      {/* Legend Footer */}
      <div className="flex items-center justify-between px-2">
         <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
               <Type className="w-3 h-3" /> Shift + Enter para pular linha
            </span>
            <span className="text-[10px] font-bold text-slate-300">|</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
               <User className="w-3 h-3" /> Use @ para menções internas
            </span>
         </div>
         <Badge variant="secondary" className="bg-slate-100 text-slate-400 border-none text-[8px] font-bold py-0 h-4">ASSINATURA ATIVA</Badge>
      </div>
    </div>
  );
}
