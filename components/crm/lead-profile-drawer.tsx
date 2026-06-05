"use client";

import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Phone, 
  Mail, 
  Building2, 
  Calendar, 
  Clock, 
  MessageSquare, 
  Zap, 
  FileText, 
  CheckCircle2, 
  Tag, 
  MoreVertical,
  Plus,
  History,
  Send,
  TrendingUp
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function LeadProfileDrawer({ 
  leadId, 
  open, 
  onClose 
}: { 
  leadId: string | null; 
  open: boolean; 
  onClose: () => void 
}) {
  if (!leadId) return null;

  // Mock data for the selected lead
  const leadData = {
    name: "Ricardo Almeida",
    phone: "+55 11 98888-7777",
    email: "ricardo.almeida@empresa.com",
    company: "Condomínio Edifício Solar",
    origin: "Instagram Ads",
    value: 4500,
    stage: "Qualificação",
    score: 85,
    temperature: "quente",
    responsible: "Alice Silva",
    tags: ["CONDOMÍNIO", "VIP", "PROPOSTA_SOLICITADA"],
    timeline: [
      { id: "t1", type: "system", title: "Lead Criado via WhatsApp", time: "Há 2 dias", desc: "Origem Identificada: Anúncio Instagram" },
      { id: "t2", type: "note", title: "Nota Interna", time: "Há 1 dia", desc: "Interessado no plano corporativo para 50 unidades." },
      { id: "t3", type: "task", title: "Tarefa Concluída", time: "Hoje, 10:30", desc: "Primeiro contato realizado via telefone." },
    ]
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-xl p-0 flex flex-col h-full bg-white border-l border-slate-200 shadow-2xl">
         <ScrollArea className="flex-1">
            <div className="p-8 space-y-8">
               {/* Header Info */}
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <Avatar className="w-16 h-16 border-4 border-slate-50 shadow-md">
                        <AvatarFallback className="bg-indigo-50 text-indigo-700 text-xl font-bold">RA</AvatarFallback>
                     </Avatar>
                     <div className="space-y-1">
                        <h2 className="text-xl font-bold text-slate-900 tracking-tight">{leadData.name}</h2>
                        <div className="flex items-center gap-2">
                           <Badge variant="outline" className="bg-rose-50 text-rose-600 border-none text-[9px] font-bold uppercase tracking-wider">Lead Quente</Badge>
                           <Badge variant="outline" className="bg-slate-100 text-slate-500 border-none text-[9px] font-bold uppercase tracking-wider">{leadData.stage}</Badge>
                        </div>
                     </div>
                  </div>
                  <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5 text-slate-400" /></Button>
               </div>

               {/* Quick Stats Grid */}
               <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-1 items-center text-center">
                     <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">Valor Potencial</span>
                     <span className="text-sm font-bold text-slate-800">R$ {leadData.value.toLocaleString()}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col gap-1 items-center text-center">
                     <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest leading-none">Lead Score</span>
                     <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        <span className="text-sm font-bold text-emerald-700">{leadData.score}</span>
                     </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex flex-col gap-1 items-center text-center">
                     <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest leading-none">Interações</span>
                     <span className="text-sm font-bold text-indigo-700">12</span>
                  </div>
               </div>

               {/* Tabs Section */}
               <Tabs defaultValue="dados" className="w-full">
                  <TabsList className="w-full bg-slate-50 p-1 h-11 rounded-xl mb-6">
                     <TabsTrigger value="dados" className="flex-1 rounded-lg text-xs font-bold uppercase py-2">Sobre</TabsTrigger>
                     <TabsTrigger value="history" className="flex-1 rounded-lg text-xs font-bold uppercase py-2">Atividade</TabsTrigger>
                     <TabsTrigger value="tasks" className="flex-1 rounded-lg text-xs font-bold uppercase py-2">Tarefas</TabsTrigger>
                     <TabsTrigger value="notes" className="flex-1 rounded-lg text-xs font-bold uppercase py-2">Notas</TabsTrigger>
                  </TabsList>

                  <TabsContent value="dados" className="space-y-6 m-0">
                     <Card className="shadow-none border-slate-100">
                        <CardHeader className="p-4 bg-slate-50/50 border-b border-slate-100">
                           <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Informações de Contato</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                           <div className="flex items-center gap-4">
                              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                 <Phone className="w-4 h-4" />
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">WhatsApp</span>
                                 <span className="text-xs font-bold text-slate-700">{leadData.phone}</span>
                              </div>
                           </div>
                           <div className="flex items-center gap-4">
                              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                 <Mail className="w-4 h-4" />
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">E-mail</span>
                                 <span className="text-xs font-bold text-slate-700">{leadData.email}</span>
                              </div>
                           </div>
                           <div className="flex items-center gap-4">
                              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                 <Building2 className="w-4 h-4" />
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Empresa</span>
                                 <span className="text-xs font-bold text-slate-700">{leadData.company}</span>
                              </div>
                           </div>
                        </CardContent>
                     </Card>

                     <div className="space-y-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-1">Tags Ativas</h4>
                        <div className="flex flex-wrap gap-2">
                           {leadData.tags.map(tag => (
                              <Badge key={tag} variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 text-[9px] font-bold px-3 py-1 uppercase tracking-wide">
                                 <Tag className="w-3 h-3 mr-1 text-slate-400" /> {tag}
                              </Badge>
                           ))}
                           <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg border border-dashed border-slate-200 text-slate-400"><Plus className="w-3.5 h-3.5" /></Button>
                        </div>
                     </div>
                  </TabsContent>

                  <TabsContent value="history" className="m-0 space-y-6">
                     <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                        {leadData.timeline.map((item, idx) => (
                           <div key={item.id} className="relative">
                              <div className={cn(
                                 "absolute -left-[22px] top-1 w-4 h-4 rounded-full ring-4 ring-white flex items-center justify-center",
                                 item.type === 'system' ? "bg-indigo-500" : item.type === 'note' ? "bg-amber-500" : "bg-emerald-500"
                              )}>
                                 {item.type === 'system' ? <Zap className="w-2 h-2 text-white" /> : <FileText className="w-2 h-2 text-white" />}
                              </div>
                              <div className="space-y-1">
                                 <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">{item.title}</span>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{item.time}</span>
                                 </div>
                                 <p className="text-[10px] text-slate-500 leading-relaxed italic">{item.desc}</p>
                              </div>
                           </div>
                        ))}
                     </div>
                  </TabsContent>

                  <TabsContent value="tasks" className="m-0 space-y-4">
                     <div className="p-4 rounded-2xl border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-center gap-3 py-10">
                        <Clock className="w-10 h-10 text-slate-200" />
                        <div className="space-y-1">
                           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nenhuma tarefa pendente</p>
                           <p className="text-[10px] text-slate-400">Tudo em dia com este lead hoje.</p>
                        </div>
                        <Button variant="outline" size="sm" className="h-9 gap-2 border-slate-200 uppercase text-[10px] font-bold tracking-widest">
                           <Plus className="w-3.5 h-3.5" /> Criar Tarefa
                        </Button>
                     </div>
                  </TabsContent>
               </Tabs>
            </div>
         </ScrollArea>

         <SheetFooter className="p-6 border-t border-slate-100 bg-slate-50/50">
            <div className="w-full flex items-center gap-3">
               <Button variant="outline" className="flex-1 h-12 border-slate-200 font-bold uppercase text-[10px] tracking-widest gap-2">
                  <Send className="w-4 h-4 text-emerald-500" /> Chamar WhatsApp
               </Button>
               <Button className="flex-1 h-12 bg-slate-900 font-bold uppercase text-[10px] tracking-widest gap-2 shadow-lg shadow-slate-900/10">
                  <FileText className="w-4 h-4 text-amber-500" /> Nova Proposta
               </Button>
            </div>
         </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
