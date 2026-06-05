import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Bot, 
  Cpu, 
  Plus, 
  MessageSquare, 
  Zap, 
  Settings, 
  PlayCircle,
  BrainCircuit,
  Globe,
  MoreVertical,
  Search,
  Filter,
  BarChart3,
  Clock,
  ArrowUpRight,
  UserCheck,
  Power,
  Edit2
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { cn } from "@/lib/utils";

const bots = [
  { 
    id: "1", 
    name: "Triagem Inicial", 
    status: "active", 
    instance: "WhatsApp Business 01", 
    sector: "Vendas", 
    hours: "24h / 7 dias",
    totalchats: 1250,
    transferRate: 15,
    resolveRate: 85,
    lastUpdate: "Há 10 min",
    color: "bg-indigo-500"
  },
  { 
    id: "2", 
    name: "Suporte N1", 
    status: "active", 
    instance: "Suporte SAC", 
    sector: "Suporte", 
    hours: "08:00 - 18:00",
    totalchats: 850,
    transferRate: 40,
    resolveRate: 60,
    lastUpdate: "Há 2 horas",
    color: "bg-emerald-500"
  },
  { 
    id: "3", 
    name: "Qualificação Imóveis", 
    status: "inactive", 
    instance: "WhatsApp Business 02", 
    sector: "Vendas", 
    hours: "24h / 7 dias",
    totalchats: 342,
    transferRate: 25,
    resolveRate: 75,
    lastUpdate: "Ontem",
    color: "bg-amber-500"
  }
];

export default function ChatbotPage() {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Gestão de Chatbots</h1>
          <p className="text-sm text-slate-500 font-medium">Configure assistentes virtuais para automatizar o atendimento inicial.</p>
        </div>
        <div className="flex items-center gap-3">
           <Link href="/chatbot/fluxos">
              <Button variant="outline" size="sm" className="h-10 border-slate-200 gap-2 font-bold uppercase text-[10px] tracking-widest shadow-sm">
                 <Zap className="w-3.5 h-3.5 text-amber-500" /> Fluxos de Conversa
              </Button>
           </Link>
           <Button size="sm" className="h-10 bg-slate-900 gap-2 shadow-lg shadow-slate-900/10 uppercase text-[10px] font-bold tracking-widest">
              <Plus className="w-4 h-4" /> Novo Bot
           </Button>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid gap-6 md:grid-cols-4">
         <Card className="shadow-sm border-slate-200 bg-white">
            <CardContent className="p-5 space-y-2">
               <div className="flex items-center justify-between">
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                     <MessageSquare className="w-4 h-4" />
                  </div>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-none text-[8px] font-bold">+12%</Badge>
               </div>
               <div>
                  <h3 className="text-xl font-bold text-slate-900">2.442</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Atendimentos</p>
               </div>
            </CardContent>
         </Card>
         <Card className="shadow-sm border-slate-200 bg-white">
            <CardContent className="p-5 space-y-2">
               <div className="flex items-center justify-between">
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                     <UserCheck className="w-4 h-4" />
                  </div>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-none text-[8px] font-bold">Excelente</Badge>
               </div>
               <div>
                  <h3 className="text-xl font-bold text-slate-900">73.3%</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resolução Automática</p>
               </div>
            </CardContent>
         </Card>
         <Card className="shadow-sm border-slate-200 bg-white">
            <CardContent className="p-5 space-y-2">
               <div className="flex items-center justify-between">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                     <ArrowUpRight className="w-4 h-4" />
                  </div>
                  <Badge variant="outline" className="bg-amber-50 text-amber-600 border-none text-[8px] font-bold">Normal</Badge>
               </div>
               <div>
                  <h3 className="text-xl font-bold text-slate-900">26.7%</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Taxa de Handoff</p>
               </div>
            </CardContent>
         </Card>
         <Card className="shadow-sm border-slate-200 bg-white">
            <CardContent className="p-5 space-y-2">
               <div className="flex items-center justify-between">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                     <Clock className="w-4 h-4" />
                  </div>
                  <Badge variant="outline" className="bg-slate-50 text-slate-400 border-none text-[8px] font-bold">-2m</Badge>
               </div>
               <div>
                  <h3 className="text-xl font-bold text-slate-900">12s</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tempo Médio Resposta</p>
               </div>
            </CardContent>
         </Card>
      </div>

      <div className="grid gap-6">
         {/* Search & Filter */}
         <div className="flex items-center gap-4">
            <div className="relative group flex-1 max-w-sm">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
               <Input placeholder="Buscar assistente..." className="pl-9 h-10 border-slate-200 shadow-sm" />
            </div>
            <Button variant="outline" size="icon" className="h-10 w-10 border-slate-200 shadow-sm"><Filter className="w-4 h-4 text-slate-500" /></Button>
         </div>

         {/* Bot List Table */}
         <Card className="shadow-sm border-slate-200 overflow-hidden">
            <CardContent className="p-0">
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="bg-slate-50/50 text-[10px] text-slate-400 uppercase font-bold border-b border-slate-100">
                        <tr>
                           <th className="px-6 py-4">Assistente Virtual</th>
                           <th className="px-6 py-4">Status & Presença</th>
                           <th className="px-6 py-4">Instância Vinculada</th>
                           <th className="px-6 py-4 text-center">Performance</th>
                           <th className="px-6 py-4 text-right">Ações</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {bots.map((bot) => (
                           <tr key={bot.id} className="group hover:bg-slate-50/30 transition-colors">
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg", bot.color)}>
                                       <Bot className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                       <span className="text-[11px] font-bold text-slate-900 uppercase tracking-tight">{bot.name}</span>
                                       <span className="text-[9px] font-medium text-slate-400">Setor: {bot.sector}</span>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center gap-2">
                                       <div className={cn("w-2 h-2 rounded-full", bot.status === 'active' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : "bg-slate-300")} />
                                       <span className={cn("text-[10px] font-bold uppercase", bot.status === 'active' ? "text-emerald-600" : "text-slate-400")}>
                                          {bot.status === 'active' ? "Em Operação" : "Desativado"}
                                       </span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
                                       <Clock className="w-3 h-3" /> {bot.hours}
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">{bot.instance}</span>
                                    <span className="text-[9px] font-medium text-slate-400 italic">Atualizado {bot.lastUpdate}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex flex-col items-center gap-2">
                                    <div className="flex items-center gap-6">
                                       <div className="text-center">
                                          <p className="text-[11px] font-bold text-slate-900">{bot.resolveRate}%</p>
                                          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Resolução</p>
                                       </div>
                                       <div className="text-center">
                                          <p className="text-[11px] font-bold text-slate-900">{bot.totalchats}</p>
                                          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Sessões</p>
                                       </div>
                                    </div>
                                    <div className="h-1 w-32 bg-slate-100 rounded-full overflow-hidden">
                                       <div 
                                          className="h-full bg-indigo-500 rounded-full" 
                                          style={{ width: `${bot.resolveRate}%` }}
                                       />
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-indigo-600">
                                       <PlayCircle className="w-4 h-4" />
                                    </Button>
                                    <DropdownMenu>
                                       <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8 text-slate-400")}>
                                          <MoreVertical className="w-4 h-4" />
                                       </DropdownMenuTrigger>
                                       <DropdownMenuContent align="end" className="w-52">
                                          <DropdownMenuLabel className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 py-1.5">Ações do Bot</DropdownMenuLabel>
                                          <DropdownMenuItem className="gap-2 text-[11px] font-bold">
                                             <Edit2 className="w-3.5 h-3.5 text-indigo-500" /> Editar Configurações
                                          </DropdownMenuItem>
                                          <DropdownMenuItem className="gap-2 text-[11px] font-bold text-rose-600">
                                             <Power className="w-3.5 h-3.5" /> {bot.status === 'active' ? "Pausar Atendimento" : "Ativar Bot"}
                                          </DropdownMenuItem>
                                       </DropdownMenuContent>
                                    </DropdownMenu>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </CardContent>
         </Card>

         <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-sm border-slate-200">
               <CardHeader className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-row items-center justify-between">
                  <div>
                     <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-900">Picos de Atendimento</CardTitle>
                     <CardDescription className="text-xs">Horários com maior volume de interações automáticas.</CardDescription>
                  </div>
                  <BarChart3 className="w-5 h-5 text-indigo-500" />
               </CardHeader>
               <CardContent className="p-6 h-[200px] flex items-end justify-between gap-1">
                  {[45, 60, 45, 30, 55, 80, 95, 70, 50, 40, 30, 25].map((h, i) => (
                     <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                        <div 
                           className="w-full bg-indigo-50 group-hover:bg-indigo-500 rounded-t-sm transition-all duration-500" 
                           style={{ height: `${h}%` }}
                        />
                        <span className="text-[8px] font-bold text-slate-400 uppercase group-hover:text-slate-900 transition-colors">{i*2}h</span>
                     </div>
                  ))}
               </CardContent>
            </Card>

            <Card className="bg-slate-900 text-white shadow-xl border-none relative overflow-hidden flex flex-col justify-center p-8">
               <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                     <BrainCircuit className="w-6 h-6 text-indigo-300" />
                  </div>
                  <div className="space-y-1">
                     <h3 className="text-xl font-bold tracking-tight">Potencialize com IA</h3>
                     <p className="text-sm text-slate-400 font-medium leading-relaxed">
                        Conecte o Gemini ou OpenAI para respostas inteligentes e reconhecimento de intenção em tempo real.
                     </p>
                  </div>
                  <Button className="w-fit bg-white text-slate-900 hover:bg-slate-50 font-bold uppercase text-[10px] tracking-widest px-6 h-10">
                     Ativar Inteligência Artificial
                  </Button>
               </div>
               <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Globe className="w-40 h-40" />
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
}

