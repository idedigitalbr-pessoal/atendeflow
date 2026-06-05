"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus, 
  Shield, 
  Mail, 
  Phone, 
  Clock, 
  MessageSquare,
  Star,
  Settings2,
  Trash2,
  UserCheck,
  UserX,
  Target,
  Smartphone,
  Briefcase,
  Users2,
  Calendar,
  PenTool,
  Palette,
  Eye,
  EyeOff,
  UserCog
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";

const agents = [
  {
    id: "1",
    name: "Alice Silva",
    email: "alice@empresa.com",
    role: "Admin",
    status: "online",
    activeChats: 5,
    maxChats: 10,
    avgTime: "1m 45s",
    rating: 4.9,
    queues: ["Vendas", "Suporte VIP"],
    lastActive: "Agora",
    avatar: "AS",
    phone: "+55 11 99999-0001",
    sector: "Comercial",
  },
  {
    id: "2",
    name: "João Paulo",
    email: "joao@empresa.com",
    role: "Agente",
    status: "busy",
    activeChats: 8,
    maxChats: 12,
    avgTime: "3m 12s",
    rating: 4.7,
    queues: ["Financeiro"],
    lastActive: "2 min atrás",
    avatar: "JP",
    phone: "+55 11 99999-0002",
    sector: "Financeiro",
  },
  {
    id: "3",
    name: "Maria Eduarda",
    email: "maria@empresa.com",
    role: "Supervisor",
    status: "online",
    activeChats: 2,
    maxChats: 15,
    avgTime: "1m 20s",
    rating: 5.0,
    queues: ["Vendas", "Retenção"],
    lastActive: "Agora",
    avatar: "ME",
    phone: "+55 11 99999-0003",
    sector: "Gestão",
  },
  {
    id: "4",
    name: "Carlos Lima",
    email: "carlos@empresa.com",
    role: "Agente",
    status: "offline",
    activeChats: 0,
    maxChats: 8,
    avgTime: "4m 05s",
    rating: 4.2,
    queues: ["Suporte Geral"],
    lastActive: "2 horas atrás",
    avatar: "CL",
    phone: "+55 11 99999-0004",
    sector: "Suporte",
  }
];

import { AgentForm } from "@/components/agents/agent-form";

export default function AtendentesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingAgent, setEditingAgent] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const statusColors = {
    online: "bg-emerald-500",
    busy: "bg-amber-500",
    away: "bg-rose-500",
    offline: "bg-slate-300"
  };

  const statusLabels = {
    online: "Online",
    busy: "Ocupado",
    away: "Ausente",
    offline: "Offline"
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Gestão da Equipe</h1>
          <p className="text-sm text-slate-500 font-medium">Controle operadores, permissões e monitore a performance individual.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/atendentes/permissoes">
            <Button variant="outline" size="sm" className="h-9 border-slate-200 gap-2 font-bold uppercase text-[10px] tracking-widest">
              <Shield className="w-3.5 h-3.5 text-indigo-500" /> Permissões
            </Button>
          </Link>
          <Button variant="outline" size="sm" className="h-9 border-slate-200">
            Exportar CSV
          </Button>

          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger className={cn(buttonVariants({ size: "sm" }), "h-9 bg-slate-900 gap-2")} onClick={() => setEditingAgent(null)}>
              <UserPlus className="w-4 h-4" /> Adicionar Membro
            </SheetTrigger>
            <SheetContent className="sm:max-w-xl overflow-y-auto w-full">
              <SheetHeader className="mb-6">
                <SheetTitle className="text-xl font-bold uppercase tracking-tight">
                  {editingAgent ? "Editar Atendente" : "Configurar Novo Atendente"}
                </SheetTitle>
                <SheetDescription>
                  Preencha os dados abaixo para {editingAgent ? "atualizar" : "criar"} o perfil do colaborador.
                </SheetDescription>
              </SheetHeader>
              <AgentForm 
                initialData={editingAgent} 
                onSuccess={() => setIsSheetOpen(false)} 
              />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ativos Agora</p>
                <h3 className="text-xl font-bold text-slate-900">12 / 15</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Média de Chats</p>
                <h3 className="text-xl font-bold text-slate-900">4.2</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avaliação Média</p>
                <h3 className="text-xl font-bold text-slate-900">4.8 / 5</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tempo Resposta</p>
                <h3 className="text-xl font-bold text-slate-900">2m 14s</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-slate-200">
        <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-6 flex flex-row items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-1 min-w-[240px]">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Buscar por nome, e-mail ou fila..." 
                className="pl-9 h-10 bg-white border-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" className="h-10 w-10 border-slate-200">
              <Filter className="w-4 h-4 text-slate-500" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-white text-[10px] font-bold py-1 px-3 border-slate-200 text-slate-600">TODOS (24)</Badge>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 text-[10px] font-bold py-1 px-3 border-emerald-100">ONLINE (12)</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80 text-[10px] text-slate-400 uppercase font-bold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Membro</th>
                  <th className="px-6 py-4">Setor & Perfil</th>
                  <th className="px-6 py-4">Presença</th>
                  <th className="px-6 py-4">Carga de Trabalho</th>
                  <th className="px-6 py-4">Performance</th>
                  <th className="px-6 py-4">Filas</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {agents.map((agent) => (
                  <tr key={agent.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-1 ring-slate-100">
                          <AvatarImage src={`https://avatar.vercel.sh/${agent.name}`} />
                          <AvatarFallback className="bg-indigo-50 text-indigo-700 font-bold">{agent.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            {agent.name}
                            {agent.role === 'Admin' && <Shield className="w-3 h-3 text-emerald-500" />}
                          </p>
                          <p className="text-[11px] text-slate-400 font-medium">{agent.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-0.5">
                         <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tighter">{agent.sector}</span>
                         <Badge variant="secondary" className="bg-slate-100 text-[8px] font-bold text-slate-500 py-0 px-1 w-fit">{agent.role}</Badge>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <div className={cn("w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.1)]", statusColors[agent.status as keyof typeof statusColors])} />
                          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tighter">{statusLabels[agent.status as keyof typeof statusLabels]}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium ml-4 italic">visto {agent.lastActive}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>{agent.activeChats} / {agent.maxChats}</span>
                          <span>{Math.round((agent.activeChats / agent.maxChats) * 100)}%</span>
                        </div>
                        <div className="h-1.5 w-32 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full rounded-full transition-all duration-1000",
                              agent.activeChats / agent.maxChats > 0.8 ? "bg-rose-500" : agent.activeChats / agent.maxChats > 0.5 ? "bg-amber-500" : "bg-emerald-500"
                            )} 
                            style={{ width: `${(agent.activeChats / agent.maxChats) * 100}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                           <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                           <span className="text-xs font-bold text-slate-900">{agent.rating}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{agent.avgTime} tma</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {agent.queues.map((q, i) => (
                          <Badge key={i} variant="secondary" className="bg-slate-100 border-none text-[9px] font-bold text-slate-500 uppercase py-0 px-1.5 rounded-sm">
                            {q}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8 text-slate-400 hover:text-slate-900")}>
                          <MoreVertical className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-52">
                          <DropdownMenuLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Ações Rápidas</DropdownMenuLabel>
                          <DropdownMenuItem 
                            className="gap-2 text-[11px] font-bold cursor-pointer"
                            onClick={() => {
                              setEditingAgent(agent);
                              setIsSheetOpen(true);
                            }}
                          >
                             <Settings2 className="w-3.5 h-3.5 text-indigo-500" /> Editar Perfil
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-[11px] font-bold">
                             <Target className="w-3.5 h-3.5" /> Ver Histórico
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 text-[11px] font-bold text-amber-600">
                             <UserX className="w-3.5 h-3.5" /> Suspender Acesso
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-[11px] font-bold text-rose-600 hover:text-rose-600 hover:bg-rose-50">
                             <Trash2 className="w-3.5 h-3.5" /> Remover da Equipe
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
