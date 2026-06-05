"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  History, 
  Calendar, 
  User, 
  Shield, 
  Activity, 
  Monitor, 
  MoreVertical,
  Info,
  CheckCircle2,
  AlertCircle,
  XCircle,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

const logs = [
  { id: "1", date: "Hoje, 14:30:22", user: "Rodrigo Santos", profile: "ADM", action: "Login", module: "AUTH", ip: "192.168.1.1", status: "success", desc: "Login bem sucedido via interface web." },
  { id: "2", date: "Hoje, 13:12:05", user: "Alice Silva", profile: "ATENDENTE", action: "Mensagem Apagada", module: "CHATS", ip: "192.168.1.45", status: "warning", desc: "Apagou mensagem no chat #8592." },
  { id: "3", date: "Hoje, 12:45:10", user: "Sistema", profile: "BOT", action: "Transferência", module: "CRM", ip: "::1", status: "success", desc: "Lead #124 transferido para fila Vendas." },
  { id: "4", date: "Ontem, 18:22:15", user: "Joao Pedro", profile: "ATENDENTE", action: "Instância Desconectada", module: "WHATSAPP", ip: "172.16.0.4", status: "error", desc: "Falha na conexão com instância WA-01." },
  { id: "5", date: "Ontem, 17:05:44", user: "Maria Eduarda", profile: "SUPERVISOR", action: "Alteração de IA", module: "CONFIG", ip: "10.0.0.8", status: "info", desc: "Prompt do assistente Vendas atualizado." },
];

export default function AuditLogsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'success': return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />;
      case 'warning': return <AlertCircle className="w-3.5 h-3.5 text-amber-500" />;
      case 'error': return <XCircle className="w-3.5 h-3.5 text-rose-500" />;
      default: return <Info className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Logs de Auditoria</h1>
          <p className="text-sm text-slate-500 font-medium">Rastreamento completo de todas as ações importantes realizadas no sistema.</p>
        </div>
        <Button variant="outline" size="sm" className="h-10 border-slate-200 gap-2 font-bold uppercase text-[10px] tracking-widest bg-white">
           <RefreshCw className="w-3.5 h-3.5 text-slate-400" /> Atualizar Logs
        </Button>
      </div>

      {/* Filtros */}
      <Card className="shadow-sm border-slate-200 bg-white">
         <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
               <div className="relative group lg:col-span-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <Input 
                    placeholder="Buscar por usuário ou ação..." 
                    className="pl-9 h-10 border-slate-200"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
               <Select defaultValue="todos">
                  <SelectTrigger className="h-10 border-slate-200 text-xs font-bold uppercase tracking-tight">
                     <SelectValue placeholder="Módulo" />
                  </SelectTrigger>
                  <SelectContent>
                     <SelectItem value="todos">Todos Módulos</SelectItem>
                     <SelectItem value="auth">Autenticação</SelectItem>
                     <SelectItem value="chats">Atendimentos</SelectItem>
                     <SelectItem value="crm">CRM</SelectItem>
                     <SelectItem value="config">Configurações</SelectItem>
                  </SelectContent>
               </Select>
               <Select defaultValue="todos">
                  <SelectTrigger className="h-10 border-slate-200 text-xs font-bold uppercase tracking-tight">
                     <SelectValue placeholder="Ação" />
                  </SelectTrigger>
                  <SelectContent>
                     <SelectItem value="todos">Todas Ações</SelectItem>
                     <SelectItem value="login">Login / Logout</SelectItem>
                     <SelectItem value="create">Criação</SelectItem>
                     <SelectItem value="delete">Exclusão</SelectItem>
                  </SelectContent>
               </Select>
               <Button variant="outline" className="h-10 border-slate-100 bg-slate-50/50 gap-2 font-bold uppercase text-[10px] tracking-widest">
                  <Filter className="w-3.5 h-3.5" /> Mais Filtros
               </Button>
            </div>
         </CardContent>
      </Card>

      {/* Logs Table */}
      <Card className="shadow-sm border-slate-200 overflow-hidden">
         <CardContent className="p-0">
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase font-bold border-b border-slate-100">
                     <tr>
                        <th className="px-6 py-4">Data e Hora</th>
                        <th className="px-6 py-4">Usuário</th>
                        <th className="px-6 py-4">Ação / Módulo</th>
                        <th className="px-6 py-4">IP</th>
                        <th className="px-6 py-4">Descrição</th>
                        <th className="px-6 py-4 text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {logs.map((log) => (
                        <tr key={log.id} className="group hover:bg-slate-50/30 transition-colors">
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                 <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                 <span className="text-[11px] font-bold text-slate-900 tracking-tight whitespace-nowrap">{log.date}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="flex flex-col">
                                 <span className="text-[11px] font-bold text-slate-900 uppercase tracking-tight">{log.user}</span>
                                 <span className="text-[9px] font-medium text-slate-400">{log.profile}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="flex flex-col gap-1">
                                 <div className="flex items-center gap-1.5">
                                    <Activity className="w-3 h-3 text-indigo-500" />
                                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">{log.action}</span>
                                 </div>
                                 <Badge variant="outline" className="text-[8px] font-bold text-slate-400 border-slate-200 py-0 h-4 w-fit">{log.module}</Badge>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                 <Monitor className="w-3.5 h-3.5 text-slate-400" />
                                 <span className="text-[10px] font-mono font-bold text-slate-500">{log.ip}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <p className="text-[11px] text-slate-500 max-w-xs">{log.desc}</p>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 {getStatusIcon(log.status)}
                                 <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreVertical className="w-4 h-4" />
                                 </Button>
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </CardContent>
      </Card>

      {/* Summary Footer */}
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4">
         <p>Mostrando 5 de 12.440 registros</p>
         <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-8 px-4 text-slate-400">Anterior</Button>
            <div className="flex items-center p-1 bg-slate-100 rounded-lg shrink-0">
               <div className="w-6 h-6 bg-white shadow-sm flex items-center justify-center rounded text-indigo-600">1</div>
               <div className="w-6 h-6 flex items-center justify-center rounded">2</div>
               <div className="w-6 h-6 flex items-center justify-center rounded">3</div>
            </div>
            <Button variant="ghost" size="sm" className="h-8 px-4 text-slate-900">Próximo</Button>
         </div>
      </div>
    </div>
  );
}
