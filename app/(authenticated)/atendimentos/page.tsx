"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  MoreVertical, 
  Smartphone,
  Hash, 
  Tag, 
  CheckCheck,
  Check,
  Plus,
  Bot,
  User as UserIcon,
  Zap,
  Mic,
  FileIcon,
  MessageSquare,
  Sparkles, 
  FileText, 
  BrainCircuit, 
  Target, 
  Activity, 
  History,
  TrendingUp,
  ListTodo
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChatComposer } from "@/components/chat/composer";
import { cn } from "@/lib/utils";
import { useNotificationStore } from "@/hooks/use-notifications";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

interface Message {
  id: string;
  sender: "customer" | "agent" | "system" | "bot";
  text: string;
  time: string;
  type: "text" | "audio" | "file";
  status?: "sent" | "received" | "read";
  isInternal?: boolean;
}

export default function AtendimentosPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "customer", text: "Olá! Gostaria de solicitar uma proposta para meu condomínio. Vi o anúncio no Instagram.", time: "14:18", type: "text" },
    { id: "2", sender: "bot", text: "Olá João! Sou o assistente virtual da AtendeFlow. Como posso ajudar com seu condomínio hoje?", time: "14:18", type: "text" },
    { id: "3", sender: "agent", text: "Com certeza, João! Para agilizarmos, poderia me informar o número de unidades e o CEP do condomínio?", time: "14:20", type: "text", status: "read" },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { playNotificationSound } = useNotificationStore();

  const handleSendMessage = (text: string, type: "text" | "audio" | "file") => {
    const isInternal = text.startsWith("@");
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: "agent",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type,
      status: "sent",
      isInternal
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    if (!isInternal) {
      // Simulate reply
      setTimeout(() => {
        const reply: Message = {
          id: (Date.now() + 1).toString(),
          sender: "customer",
          text: "Obrigado pelo retorno agil!",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: "text"
        };
        setMessages(prev => [...prev, reply]);
        playNotificationSound("newMessage");
      }, 2000);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const chats = [
    { id: 1, name: "João Pereira", lastMsg: "Olá, gostaria de saber mais sobre o plano gold...", time: "14:20", unread: 2, status: "Pendente", badge: "Comercial" },
    { id: 2, name: "Mariana Costa", lastMsg: "O boleto já foi pago agora a pouco.", time: "14:05", unread: 0, status: "Em Curso", badge: "Financeiro" },
    { id: 3, name: "Roberto Dias", lastMsg: "Obrigado pela ajuda!", time: "13:50", unread: 0, status: "Finalizado", badge: "Suporte" },
    { id: 4, name: "Ana Souza", lastMsg: "Qual o prazo de entrega?", time: "Ontem", unread: 0, status: "Em Curso", badge: "Vendas" },
    { id: 5, name: "Carlos Lima", lastMsg: "Não consigo acessar meu painel.", time: "Ontem", unread: 5, status: "Urgente", badge: "Suporte" },
  ];

  const [isBotActive, setIsBotActive] = useState(true);

  return (
    <div className="h-[calc(100vh-160px)] flex gap-4 md:gap-6 overflow-hidden">
      {/* Sidebar de Conversas */}
      <Card className="w-80 hidden md:flex flex-col overflow-hidden shadow-sm border-slate-200">
        <CardHeader className="p-4 space-y-4 bg-slate-50/50 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Conversas Ativas</CardTitle>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 text-[10px] font-bold">12</Badge>
          </div>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input placeholder="Filtrar contatos..." className="pl-9 h-9 bg-white border-slate-200 text-xs focus-visible:ring-emerald-500/20" />
          </div>
        </CardHeader>
        <ScrollArea className="flex-1">
          <div className="divide-y divide-slate-50">
            {chats.map((chat) => (
              <div key={chat.id} className="p-4 hover:bg-slate-50 cursor-pointer transition-colors space-y-2 group border-l-2 border-transparent hover:border-emerald-500">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8 border border-slate-200">
                      <AvatarFallback className="text-[10px] bg-indigo-50 text-indigo-700 font-bold">{chat.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                       <div className="flex items-center gap-2">
                          <span className="font-bold text-[11px] text-slate-900 group-hover:text-emerald-600 transition-colors">{chat.name}</span>
                          {chat.id === 1 && isBotActive && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.4)]" />}
                       </div>
                       <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Fila: {chat.badge}</span>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400">{chat.time}</span>
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-[10px] text-slate-500 truncate pr-4 max-w-[180px] font-medium">
                    {chat.lastMsg}
                  </p>
                  {chat.unread > 0 && (
                    <span className="flex items-center justify-center w-4 h-4 bg-emerald-500 text-white text-[9px] font-bold rounded-full shadow-sm shadow-emerald-500/20">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Área de Chat */}
      <Card className="flex-1 flex flex-col overflow-hidden shadow-sm border-slate-200 bg-white relative">
        <div className="h-16 border-b border-slate-100 flex justify-between items-center px-6 bg-slate-50/20 z-10">
          <div className="flex items-center gap-4">
            <Avatar className="w-10 h-10 border-2 border-white shadow-sm ring-1 ring-slate-100">
              <AvatarFallback className="bg-emerald-50 text-emerald-700 font-bold">JP</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-sm text-slate-900 leading-none">João Pereira</h3>
              <div className="flex items-center gap-2 mt-1">
                 {isBotActive ? (
                    <div className="flex items-center gap-2">
                       <Badge variant="outline" className="bg-indigo-50 text-indigo-600 border-indigo-100 text-[8px] font-bold uppercase py-0 leading-tight">Bot Ativo</Badge>
                       <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest leading-none">Assistente Triagem</p>
                    </div>
                 ) : (
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Em atendimento</p>
                    </div>
                 )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isBotActive && (
               <div className="flex items-center gap-2 pr-2 border-r border-slate-200">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setIsBotActive(false)}
                    className="h-8 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600"
                  >
                    Pausar Bot
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => setIsBotActive(false)}
                    className="h-8 bg-indigo-600 text-[10px] font-bold uppercase tracking-widest gap-2 shadow-lg shadow-indigo-600/10 text-white"
                  >
                    <UserIcon className="w-3.5 h-3.5" /> Assumir
                  </Button>
               </div>
            )}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-slate-900"><Plus className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-slate-900"><MoreVertical className="w-4 h-4" /></Button>
            </div>
          </div>
        </div>
        
        <ScrollArea viewportRef={scrollRef} className="flex-1 p-6 md:p-8 bg-slate-50/30">
          <div className="space-y-6 max-w-3xl mx-auto">
            {isBotActive && (
               <div className="flex justify-center mb-8">
                  <Card className="max-w-md w-full bg-indigo-50/50 border-indigo-100 shadow-sm">
                     <CardContent className="p-4 space-y-3">
                        <div className="flex items-center gap-2 text-indigo-700">
                           <Bot className="w-4 h-4" />
                           <span className="text-[10px] font-bold uppercase tracking-widest">Resumo do Atendimento Bot</span>
                        </div>
                        <div className="space-y-2">
                           <div className="flex justify-between text-[11px] font-medium border-b border-indigo-100/50 pb-1.5">
                              <span className="text-indigo-600/70 capitalize">Nome Coletado:</span>
                              <span className="text-slate-900 font-bold">João Pereira</span>
                           </div>
                           <div className="flex justify-between text-[11px] font-medium border-b border-indigo-100/50 pb-1.5">
                              <span className="text-indigo-600/70 capitalize">Interesse:</span>
                              <span className="text-slate-900 font-bold">Cotação para Condomínio</span>
                           </div>
                           <div className="flex justify-between text-[11px] font-medium">
                              <span className="text-indigo-600/70 capitalize">Status IA:</span>
                              <Badge className="bg-indigo-600 h-4 text-[8px] font-bold">PRONTO PARA HANDOFF</Badge>
                           </div>
                        </div>
                     </CardContent>
                  </Card>
               </div>
            )}

            {messages.map((msg, idx) => (
              <div key={msg.id}>
                {msg.sender === 'bot' ? (
                  <div className="flex justify-center my-4">
                    <Badge variant="outline" className="bg-indigo-50/50 text-indigo-500 border-indigo-100 text-[9px] font-bold px-3 py-1 gap-2">
                       <Zap className="w-3 h-3 fill-indigo-500" />
                       ASSISTENTE DE IA: {msg.text}
                    </Badge>
                  </div>
                ) : (
                  <div className={cn("flex gap-3 items-end", msg.sender === 'agent' ? "justify-end" : "justify-start")}>
                    {msg.sender === 'customer' && (
                      <Avatar className="w-7 h-7 border shadow-sm">
                        <AvatarFallback className="text-[9px] font-bold">JP</AvatarFallback>
                      </Avatar>
                    )}
                    <div className="flex flex-col gap-1 max-w-[80%]">
                      {msg.isInternal && (
                         <div className="flex items-center gap-1.5 ml-1 mb-1">
                            <Badge className="bg-amber-100 text-amber-700 text-[8px] font-bold uppercase py-0 px-1 rounded-sm border-none">Nota Interna</Badge>
                         </div>
                      )}
                      <div className={cn(
                        "p-3 rounded-2xl text-xs font-medium shadow-sm relative",
                        msg.sender === 'agent' 
                          ? msg.isInternal ? "bg-amber-50 border border-amber-200 text-slate-700 rounded-br-none" : "bg-slate-900 text-white rounded-br-none shadow-indigo-900/5"
                          : "bg-white border border-slate-200 text-slate-700 rounded-bl-none"
                      )}>
                        {msg.type === 'audio' ? (
                          <div className="flex items-center gap-4 min-w-[200px]">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-slate-100/10 hover:bg-slate-100/20 text-white shrink-0">
                               <Mic className="w-4 h-4" />
                            </Button>
                            <div className="h-1.5 flex-1 bg-white/20 rounded-full relative overflow-hidden">
                               <div className="absolute inset-0 bg-white/40 w-[60%]" />
                            </div>
                            <span className="text-[10px] font-bold opacity-80 uppercase tracking-tighter">0:42</span>
                          </div>
                        ) : (
                          <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                        )}
                        <div className={cn("flex justify-end items-center gap-1 mt-1 opacity-60", msg.sender === 'agent' ? "text-white" : "text-slate-400")}>
                          <p className="text-[9px] font-bold uppercase tracking-tighter">{msg.time}</p>
                          {msg.sender === 'agent' && !msg.isInternal && (
                            msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-emerald-400" /> : <Check className="w-3 h-3" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 md:p-6 border-t border-slate-100 bg-white">
          <div className="max-w-4xl mx-auto">
             <ChatComposer 
              customerName="João Pereira" 
              onSend={handleSendMessage} 
             />
          </div>
        </div>
      </Card>

      {/* Info do Contato */}
      <Card className="w-80 hidden lg:flex flex-col overflow-hidden shadow-sm border-slate-200 bg-white">
        <Tabs defaultValue="info">
           <TabsList className="w-full h-11 bg-slate-50 border-b border-slate-100 p-0 rounded-none">
              <TabsTrigger value="info" className="flex-1 rounded-none text-[9px] font-bold uppercase tracking-widest data-[state=active]:bg-white border-r border-slate-100">Info</TabsTrigger>
              <TabsTrigger value="ia" className="flex-1 rounded-none text-[9px] font-bold uppercase tracking-widest data-[state=active]:bg-white">AI Copilot</TabsTrigger>
           </TabsList>
           
           <TabsContent value="info" className="m-0 border-none">
              <ScrollArea className="h-[calc(100vh-216px)]">
                 <CardHeader className="p-8 text-center space-y-4">
                    <Avatar className="w-24 h-24 mx-auto border-4 border-slate-50 shadow-md ring-1 ring-slate-100">
                    <AvatarFallback className="bg-slate-100 text-2xl font-bold">JP</AvatarFallback>
                    </Avatar>
                    <div>
                    <CardTitle className="font-bold text-lg text-slate-900 tracking-tight">João Pereira</CardTitle>
                    <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 border-none text-[9px] font-bold uppercase tracking-wider mt-1 px-3">Cliente VIP</Badge>
                    </div>
                 </CardHeader>
                 <CardContent className="p-6 space-y-8">
                    <div className="space-y-4 pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-600">+55 11 99999-9999</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center">
                        <Hash className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-600 tracking-tighter">ID: #40592</span>
                    </div>
                    </div>
                    
                    <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Tags Ativas</span>
                    <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-100 text-[10px] font-bold px-2 py-1">LEAD_QUENTE</Badge>
                        <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-100 text-[10px] font-bold px-2 py-1">CONDOMÍNIO</Badge>
                        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg border-2 border-dashed border-slate-200 text-slate-400 hover:text-emerald-500 hover:border-emerald-500 transition-all">
                        <Plus className="w-3.5 h-3.5" />
                        </Button>
                    </div>
                    </div>

                    <div className="space-y-4 pt-6">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Ações do Contato</span>
                    <div className="grid gap-2">
                        <Button className="w-full h-11 bg-slate-900 font-bold text-xs gap-2 shadow-lg shadow-slate-900/10">
                        <Tag className="w-3.5 h-3.5" /> Abrir Protocolo
                        </Button>
                        <Button variant="outline" className="w-full h-11 border-slate-200 text-slate-600 font-bold text-xs gap-2 hover:bg-slate-50">
                            Histórico Completo
                        </Button>
                    </div>
                    </div>
                 </CardContent>
              </ScrollArea>
           </TabsContent>

           <TabsContent value="ia" className="m-0 border-none">
              <ScrollArea className="h-[calc(100vh-216px)]">
                 <div className="p-6 space-y-6">
                    <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-3">
                       <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-indigo-600" />
                          <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-widest">Sugestão de Resposta</span>
                       </div>
                       <div className="bg-white p-3 rounded-xl border border-indigo-100/50 shadow-sm">
                          <p className="text-[11px] text-slate-700 leading-relaxed italic">&quot;Olá João! Com certeza, posso te enviar a proposta agora mesmo. Para o plano de condomínio com 40 unidades, temos uma condição especial. Posso enviar o PDF por aqui?&quot;</p>
                       </div>
                       <Button size="sm" className="w-full h-8 bg-indigo-600 text-[10px] font-bold tracking-widest uppercase gap-2">
                          Copiar para Editor
                       </Button>
                    </div>

                    <div className="space-y-3">
                       <div className="flex items-center gap-2 text-slate-400 px-1">
                          <Activity className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Análise de Sentimento</span>
                       </div>
                       <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-500 uppercase">POSITIVO</span>
                          <div className="flex gap-0.5">
                             {[1,2,3,4,5].map(i => <div key={i} className={cn("w-3 h-1 rounded-full", i < 5 ? "bg-emerald-500" : "bg-slate-200")} />)}
                          </div>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <div className="flex items-center gap-2 text-slate-400 px-1">
                          <History className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Resumo IA</span>
                       </div>
                       <p className="text-[10px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                          Cliente João Pereira interessado em cotação para condomínio. Viu anúncio no Instagram. Apresenta tom cordial e pressa no retorno.
                       </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                       <Button variant="outline" className="w-full justify-start h-10 border-slate-200 text-[10px] font-bold uppercase tracking-wider gap-3">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> Classificar Lead
                       </Button>
                       <Button variant="outline" className="w-full justify-start h-10 border-slate-200 text-[10px] font-bold uppercase tracking-wider gap-3">
                          <ListTodo className="w-3.5 h-3.5 text-amber-500" /> Criar Tarefa
                       </Button>
                    </div>
                 </div>
              </ScrollArea>
           </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}

