"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  User, 
  Mail, 
  Phone, 
  Briefcase, 
  Users2, 
  Shield, 
  Clock, 
  Target,
  Palette,
  CheckCircle2,
  Image as ImageIcon
} from "lucide-react";

export function AgentForm({ initialData, onSuccess }: { initialData?: any, onSuccess: () => void }) {
  return (
    <div className="space-y-6 py-4">
      <div className="flex justify-center mb-6">
         <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
               {initialData?.avatar ? (
                  <img src={`https://avatar.vercel.sh/${initialData.name}`} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                  <ImageIcon className="w-8 h-8 text-slate-300" />
               )}
            </div>
            <button className="absolute bottom-0 right-0 p-1.5 bg-slate-900 text-white rounded-full shadow-lg hover:scale-110 transition-transform">
               <PenTool className="w-3.5 h-3.5" />
            </button>
         </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Nome Completo</Label>
          <div className="relative">
             <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <Input placeholder="Ex: Alice Silva" className="pl-9" defaultValue={initialData?.name} />
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">E-mail Corporativo</Label>
          <div className="relative">
             <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <Input type="email" placeholder="alice@empresa.com" className="pl-9" defaultValue={initialData?.email} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Telefone / WhatsApp</Label>
          <div className="relative">
             <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <Input placeholder="+55 11 99999-9999" className="pl-9" defaultValue={initialData?.phone} />
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Setor / Departamento</Label>
          <div className="relative">
             <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <Input placeholder="Ex: Comercial" className="pl-9" defaultValue={initialData?.sector} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Perfil de Acesso</Label>
          <Select defaultValue={initialData?.role?.toLowerCase() || "atendente"}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione um perfil" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Administrador</SelectItem>
              <SelectItem value="supervisor">Supervisor</SelectItem>
              <SelectItem value="atendente">Atendente</SelectItem>
              <SelectItem value="comercial">Comercial</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Limite Atendimentos</Label>
          <div className="relative">
             <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <Input type="number" className="pl-9" defaultValue={initialData?.maxChats || 10} />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Filas Vinculadas</Label>
        <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
           {["Vendas", "Suporte", "Financeiro", "Retenção"].map(q => (
              <Badge key={q} variant="outline" className="bg-white hover:bg-emerald-50 hover:text-emerald-600 transition-colors cursor-pointer border-slate-200">
                {q}
              </Badge>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Horário Atendimento</Label>
          <div className="relative">
             <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <Input placeholder="08:00 - 18:00" className="pl-9" />
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Cor do Atendente</Label>
          <div className="flex items-center gap-2">
             <div className="w-10 h-10 rounded-lg bg-emerald-500 shadow-sm" />
             <Button variant="outline" size="sm" className="h-10 grow gap-2 text-xs">
                <Palette className="w-4 h-4" /> Escolher Cor
             </Button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Assinatura Automática</Label>
        <Textarea placeholder="Atenciosamente, Alice Silva - Equipe AtendeFlow" className="min-h-[80px]" />
      </div>

      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
        <div className="space-y-0.5">
           <Label className="text-xs font-bold text-slate-800">Status da Conta</Label>
           <p className="text-[10px] text-slate-500 font-medium">Ative ou desative o acesso deste atendente.</p>
        </div>
        <Switch defaultChecked />
      </div>

      <Button onClick={onSuccess} className="w-full h-12 bg-slate-900 group">
         Salvar Alterações <CheckCircle2 className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
      </Button>
    </div>
  );
}

import { PenTool } from "lucide-react";
