"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Smartphone, 
  Plus, 
  Settings2, 
  Power, 
  RefreshCw, 
  ShieldCheck,
  QrCode,
  Activity,
  History,
  CheckCircle2,
  AlertCircle,
  Clock,
  MoreVertical,
  Link2,
  Zap,
  Users,
  Database
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const instances = [
  { 
    id: "1", 
    name: "Suporte Geral", 
    phone: "+55 11 99999-9999", 
    status: "connected", 
    sector: "Suporte", 
    queue: "Nível 1", 
    lastConn: "04/06 14:20", 
    chats: 1240, 
    msgs: 156,
    webhook: true,
    socket: true
  },
  { 
    id: "2", 
    name: "Vendas_Matriz", 
    phone: "Aguardando...", 
    status: "qrcode", 
    sector: "Comercial", 
    queue: "Leads", 
    lastConn: "Indisponível", 
    chats: 0, 
    msgs: 0,
    webhook: false,
    socket: false
  },
  { 
    id: "3", 
    name: "Chatbot_IA", 
    phone: "+55 11 98888-7777", 
    status: "error", 
    sector: "Triagem", 
    queue: "Automação", 
    lastConn: "03/06 18:00", 
    chats: 4500, 
    msgs: 0,
    webhook: true,
    socket: false
  }
];

const events = [
  { type: "instance.connected", instance: "Suporte Geral", time: "14:20:05", detail: "Conexão estabelecida com sucesso" },
  { type: "message.received", instance: "Suporte Geral", time: "14:21:12", detail: "Mensagem de: +55 11 98..." },
  { type: "message.sent", instance: "Suporte Geral", time: "14:21:45", detail: "Resposta enviada via IA" },
  { type: "qrcode.updated", instance: "Vendas_Matriz", time: "14:22:00", detail: "Novo QR Code gerado" },
  { type: "connection.error", instance: "Chatbot_IA", time: "14:15:30", detail: "Erro: Browser Closed" },
];

const statusMap: Record<string, { label: string; color: string; icon: any }> = {
  connected: { label: "Conectado", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  disconnected: { label: "Desconectado", color: "bg-rose-100 text-rose-700 border-rose-200", icon: Power },
  qrcode: { label: "Aguardando QR", color: "bg-amber-100 text-amber-700 border-amber-200", icon: QrCode },
  connecting: { label: "Conectando", color: "bg-blue-100 text-blue-700 border-blue-200", icon: RefreshCw },
  error: { label: "Erro", color: "bg-rose-100 text-rose-700 border-rose-200", icon: AlertCircle },
  restarting: { label: "Reiniciando", color: "bg-slate-100 text-slate-700 border-slate-200", icon: RefreshCw },
};

export default function InstancesPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Gerenciamento de Instâncias</h1>
          <p className="text-sm text-slate-500 font-medium">Controle as sessões do WhatsApp e gerencie as conexões com a Evolution API.</p>
        </div>
        <Dialog>
          <DialogTrigger className={cn(buttonVariants({ size: "sm" }), "h-9 gap-2 bg-emerald-600 hover:bg-emerald-700")}>
            <Plus className="w-4 h-4" /> Criar Instância
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nova Instância Evolution</DialogTitle>
              <DialogDescription>
                Configure os detalhes básicos da sua nova instância do WhatsApp.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome da Instância</Label>
                <Input id="name" placeholder="Ex: Vendas_SãoPaulo" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Setor</Label>
                  <Input placeholder="Vendas" />
                </div>
                <div className="space-y-2">
                  <Label>Fila</Label>
                  <Input placeholder="Qualificação" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Webhook URL (Opcional)</Label>
                <Input placeholder="https://api.seuers.com/webhook" />
              </div>
            </div>
            <DialogFooter>
              <Button className="w-full bg-slate-900">Salvar e Gerar QR Code</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="list" className="space-y-6">
        <TabsList className="bg-slate-100 p-1 rounded-xl">
          <TabsTrigger value="list" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Smartphone className="w-4 h-4" /> Minhas Instâncias
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <History className="w-4 h-4" /> Histórico de Eventos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {instances.map((instance) => {
              const StatusIcon = statusMap[instance.status]?.icon || AlertCircle;
              return (
                <Card key={instance.id} className="shadow-sm border-slate-200 overflow-hidden group">
                  <div className={cn("h-1.5 w-full", instance.status === 'connected' ? 'bg-emerald-500' : instance.status === 'qrcode' ? 'bg-amber-400' : 'bg-rose-500')} />
                  <CardHeader className="p-6 pb-4 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-slate-100 shadow-sm group-hover:scale-110 transition-transform">
                        <Smartphone className="w-6 h-6 text-slate-400" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge variant="outline" className={cn("px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest border-none", statusMap[instance.status]?.color)}>
                           <StatusIcon className="w-3 h-3 mr-1" />
                           {statusMap[instance.status]?.label}
                        </Badge>
                        <span className="text-[10px] font-bold text-slate-400">ID: #{instance.id}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors uppercase">{instance.name}</CardTitle>
                      <p className="text-xs font-mono font-medium text-slate-500 italic tracking-tighter">{instance.phone}</p>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6 pt-0 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Setor / Fila</p>
                        <p className="text-xs font-bold text-slate-700 truncate">{instance.sector} • {instance.queue}</p>
                      </div>
                      <div className="space-y-1 text-right">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Última Conexão</p>
                        <p className="text-xs font-bold text-slate-700">{instance.lastConn}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-50">
                      <div className="text-center">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Conversas</p>
                        <p className="text-sm font-bold text-slate-900">{instance.chats}</p>
                      </div>
                      <div className="text-center border-x border-slate-50">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Hoje</p>
                        <p className="text-sm font-bold text-slate-900">{instance.msgs}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Hooks</p>
                        <div className="flex justify-center gap-1 mt-1">
                           <div className={cn("w-2 h-2 rounded-full", instance.webhook ? "bg-emerald-500" : "bg-slate-200")} />
                           <div className={cn("w-2 h-2 rounded-full", instance.socket ? "bg-emerald-500" : "bg-slate-200")} />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {instance.status === 'connected' ? (
                        <Button variant="outline" size="sm" className="flex-1 h-9 gap-2 text-rose-500 hover:bg-rose-50 border-slate-200 text-xs font-bold">
                          <Power className="w-3.5 h-3.5" /> Desconectar
                        </Button>
                      ) : (
                        <Button variant="default" size="sm" className="flex-1 h-9 gap-2 bg-slate-900 text-xs font-bold hover:bg-emerald-600 transition-colors">
                          <RefreshCw className="w-3.5 h-3.5" /> Reconectar
                        </Button>
                      )}
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger className={cn(buttonVariants({ variant: "outline", size: "icon" }), "h-9 w-9 border-slate-200 text-slate-500")}>
                           <Settings2 className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem className="gap-2 text-xs font-bold">
                            <QrCode className="w-3.5 h-3.5" /> Gerar QR Code
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-xs font-bold">
                            <RefreshCw className="w-3.5 h-3.5" /> Reiniciar Instância
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 text-xs font-bold">
                            <Users className="w-3.5 h-3.5" /> Sincronizar Contatos
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-xs font-bold">
                             <Database className="w-3.5 h-3.5" /> Sincronizar Grupos
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 text-xs font-bold">
                            <Link2 className="w-3.5 h-3.5" /> Webhook Config
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-xs font-bold">
                            <Zap className="w-3.5 h-3.5" /> Socket.IO Config
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 hover:border-emerald-400 hover:bg-emerald-50/10 transition-all cursor-pointer group h-full">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-all shadow-sm">
                <Plus className="w-6 h-6 group-hover:scale-125 transition-transform" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Adicionar Conexão</h3>
                <p className="text-[11px] font-medium text-slate-500 leading-relaxed px-4">Integre um novo número via Evolution API em segundos.</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card className="shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-600">Eventos em Tempo Real</CardTitle>
                  <CardDescription className="text-xs">Monitoramento de socket das instâncias ativas.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-none animate-pulse">LIVE</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <div className="divide-y divide-slate-50">
                  {events.map((event, i) => (
                    <div key={i} className="px-6 py-4 flex items-start justify-between hover:bg-slate-50 transition-colors group">
                      <div className="flex gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border",
                          event.type.includes('error') ? "bg-rose-50 text-rose-500 border-rose-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"
                        )}>
                          {event.type.includes('message') ? <Zap className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                             <span className="text-xs font-bold font-mono text-indigo-600 uppercase tracking-tight">{event.type}</span>
                             <span className="text-[10px] font-bold text-slate-300">•</span>
                             <span className="text-xs font-bold text-slate-700">{event.instance}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">{event.detail}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 font-mono">{event.time}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
