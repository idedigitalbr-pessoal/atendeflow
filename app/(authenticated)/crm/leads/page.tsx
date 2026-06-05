"use client";

import { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  TrendingUp, 
  Phone, 
  Mail,
  Smartphone,
  MessageSquare,
  Clock,
  User,
  ArrowRight,
  Eye,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { LeadProfileDrawer } from "@/components/crm/lead-profile-drawer";
import { cn } from "@/lib/utils";

const leads = [
  { id: "l1", name: "Ricardo Almeida", phone: "+55 11 98888-7777", email: "ricardo@empresa.com", origin: "Instagram Ads", stage: "Qualificação", responsible: "Alice Silva", value: 4500, temperature: "quente", lastInteraction: "2h atrás", nextAction: "Enviar Proposta", status: "Aberto" },
  { id: "l2", name: "Juliana Silva", phone: "+55 21 97777-6666", email: "juliana@outros.com", origin: "Indicação", stage: "Novo Lead", responsible: "João Pedro", value: 1200, temperature: "morno", lastInteraction: "5h atrás", nextAction: "Ligar", status: "Em Atendimento" },
  { id: "l3", name: "Marcos Oliveira", phone: "+55 11 96666-5555", email: "marcos@industria.com", origin: "Google Ads", stage: "Proposta Enviada", responsible: "Alice Silva", value: 8900, temperature: "frio", lastInteraction: "1d atrás", nextAction: "Follow-up", status: "Aguardando" },
];

export default function LeadsListPage() {
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const tempColors = {
    frio: "bg-blue-100 text-blue-700",
    morno: "bg-amber-100 text-amber-700",
    quente: "bg-rose-100 text-rose-700"
  };

  const handleViewLead = (id: string) => {
    setSelectedLeadId(id);
    setIsDrawerOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Gestão de Leads</h1>
          <p className="text-sm text-slate-500 font-medium">Controle total sobre a base de contatos e histórico de interações.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group lg:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input placeholder="Nome, telefone ou e-mail..." className="pl-9 h-10 border-slate-200" />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 border-slate-200"><Filter className="w-4 h-4" /></Button>
          <Button className="h-10 bg-slate-900 gap-2"><Plus className="w-4 h-4" /> Novo Lead</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-slate-100">
              <TableHead className="text-[10px] uppercase font-bold text-slate-400 py-4 px-6">Lead</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-slate-400 py-4 px-6">Origem & Etapa</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-slate-400 py-4 px-6">Responsável</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-slate-400 py-4 px-6">Valor / Temp</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-slate-400 py-4 px-6 text-center">Interação</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-slate-400 py-4 px-6">Próxima Ação</TableHead>
              <TableHead className="text-right py-4 px-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow key={lead.id} className="group hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-9 h-9 border-2 border-white shadow-sm">
                      <AvatarFallback className="bg-slate-100 text-slate-600 text-xs font-bold">{lead.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-bold text-slate-900 leading-none">{lead.name}</span>
                      <div className="flex items-center gap-1.5 opacity-60">
                         <Phone className="w-3 h-3 text-slate-400" />
                         <span className="text-[9px] font-medium text-slate-500">{lead.phone}</span>
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                     <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">{lead.origin}</span>
                     <Badge variant="secondary" className="w-fit bg-slate-100 text-[8px] font-bold text-slate-500 border-none px-1.5 py-0 h-4 uppercase">{lead.stage}</Badge>
                  </div>
                </TableCell>
                <TableCell className="px-6 py-4">
                  <div className="flex items-center gap-2">
                     <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-indigo-50 text-indigo-700 text-[8px] font-bold">AS</AvatarFallback>
                     </Avatar>
                     <span className="text-[10px] font-bold text-slate-600">{lead.responsible}</span>
                  </div>
                </TableCell>
                <TableCell className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                     <span className="text-[11px] font-bold text-slate-900">R$ {lead.value.toLocaleString()}</span>
                     <Badge className={cn("w-fit text-[8px] font-bold uppercase py-0 px-1.5 h-4 border-none", tempColors[lead.temperature as keyof typeof tempColors])}>
                        {lead.temperature}
                     </Badge>
                  </div>
                </TableCell>
                <TableCell className="px-6 py-4">
                   <div className="flex flex-col items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-300" />
                      <span className="text-[9px] font-bold text-slate-400 uppercase">{lead.lastInteraction}</span>
                   </div>
                </TableCell>
                <TableCell className="px-6 py-4">
                   <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-700">{lead.nextAction}</span>
                   </div>
                </TableCell>
                <TableCell className="px-6 py-4 text-right">
                   <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-slate-400 hover:text-indigo-600"
                        onClick={() => handleViewLead(lead.id)}
                      >
                         <Eye className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8 text-slate-400")}>
                          <MoreVertical className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                           <DropdownMenuLabel className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 py-1.5">Ações do Lead</DropdownMenuLabel>
                           <DropdownMenuItem className="gap-2 text-xs font-bold">
                              <MessageSquare className="w-3.5 h-3.5 text-emerald-500" /> Abrir Chat
                           </DropdownMenuItem>
                           <DropdownMenuItem className="gap-2 text-xs font-bold text-rose-600">
                              <AlertCircle className="w-3.5 h-3.5" /> Marcar Perdido
                           </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <LeadProfileDrawer 
        leadId={selectedLeadId} 
        open={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
      />
    </div>
  );
}
