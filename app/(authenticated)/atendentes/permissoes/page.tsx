"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Save, 
  Settings2, 
  Lock, 
  Users, 
  MessageSquare, 
  LayoutDashboard, 
  Database, 
  Target, 
  Bot, 
  Zap, 
  Smartphone, 
  BarChart3, 
  ScrollText,
  Trash2,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

const modules = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: "atendimento", label: "Atendimento", icon: <MessageSquare className="w-4 h-4" /> },
  { id: "crm", label: "CRM", icon: <Users className="w-4 h-4" /> },
  { id: "leads", label: "Leads", icon: <Target className="w-4 h-4" /> },
  { id: "grupos", label: "Grupos", icon: <Smartphone className="w-4 h-4" /> },
  { id: "chatbot", label: "Chatbot", icon: <Bot className="w-4 h-4" /> },
  { id: "ia", label: "IA", icon: <Zap className="w-4 h-4" /> },
  { id: "atendentes", label: "Atendentes", icon: <Shield className="w-4 h-4" /> },
  { id: "permissoes", label: "Permissões", icon: <Lock className="w-4 h-4" /> },
  { id: "instancias", label: "Instâncias WhatsApp", icon: <Smartphone className="w-4 h-4" /> },
  { id: "relatorios", label: "Relatórios", icon: <BarChart3 className="w-4 h-4" /> },
  { id: "logs", label: "Logs", icon: <ScrollText className="w-4 h-4" /> },
  { id: "configuracoes", label: "Configurações", icon: <Settings2 className="w-4 h-4" /> },
];

const roles = [
  { id: "admin", label: "Admin", color: "bg-slate-900", desc: "Acesso total ao sistema." },
  { id: "supervisor", label: "Supervisor", color: "bg-indigo-600", desc: "Gestão de equipe e relatórios." },
  { id: "atendente", label: "Atendente", color: "bg-emerald-600", desc: "Operação básica de chat." },
  { id: "comercial", label: "Comercial", color: "bg-blue-600", desc: "Foco em CRM e Leads." },
  { id: "financeiro", label: "Financeiro", color: "bg-amber-600", desc: "Faturamento e instâncias." },
  { id: "bot_manager", label: "Bot Manager", color: "bg-purple-600", desc: "Gestão de Chatbot e IA." },
];

export default function PermissoesPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0].id);
  const [permissions, setPermissions] = useState<Record<string, Record<string, boolean>>>({
    admin: Object.fromEntries(modules.map(m => [m.id, true])),
    atendente: {
        dashboard: true,
        atendimento: true,
        crm: true,
        leads: false,
        grupos: false,
        chatbot: false,
        ia: false,
        atendentes: false,
        permissoes: false,
        instancias: false,
        relatorios: false,
        logs: false,
        configuracoes: false,
    },
    // ... initialize others
  });

  const togglePermission = (roleId: string, moduleId: string) => {
    setPermissions(prev => ({
      ...prev,
      [roleId]: {
        ...(prev[roleId] || {}),
        [moduleId]: !(prev[roleId]?.[moduleId] ?? false)
      }
    }));
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Perfis de Acesso</h1>
          <p className="text-sm text-slate-500 font-medium">Defina o que cada nível hierárquico pode ver e fazer no AtendeFlow.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-9 border-slate-200">
            Exportar Matriz
          </Button>
          <Button size="sm" className="h-9 bg-slate-900 gap-2">
            <Plus className="w-4 h-4" /> Novo Perfil
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Sidebar de Perfis */}
        <div className="lg:col-span-3 space-y-4">
           <Card className="shadow-sm border-slate-200 overflow-hidden">
              <CardHeader className="p-4 bg-slate-50/50 border-b border-slate-100">
                 <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Níveis Disponíveis</CardTitle>
              </CardHeader>
              <CardContent className="p-2 space-y-1">
                 {roles.map(role => (
                    <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={cn(
                            "w-full p-3 flex flex-col gap-1 rounded-lg transition-all text-left group",
                            selectedRole === role.id 
                                ? "bg-white border border-slate-200 shadow-sm ring-1 ring-slate-200" 
                                : "hover:bg-slate-50"
                        )}
                    >
                        <div className="flex items-center justify-between">
                            <span className={cn("text-xs font-bold", selectedRole === role.id ? "text-slate-900" : "text-slate-600")}>{role.label}</span>
                            <div className={cn("w-1.5 h-1.5 rounded-full", role.color)} />
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium leading-tight">{role.desc}</p>
                    </button>
                 ))}
              </CardContent>
           </Card>

           <Card className="shadow-sm border-slate-200 bg-amber-50/50 border-amber-100">
              <CardContent className="p-4 flex gap-3">
                 <div className="shrink-0">
                    <Shield className="w-5 h-5 text-amber-600" />
                 </div>
                 <div className="space-y-1">
                    <p className="text-[11px] font-bold text-amber-900 uppercase leading-none">Segurança</p>
                    <p className="text-[10px] text-amber-700 font-medium">Alterações nesta matriz afetam todos os usuários vinculados ao perfil imediatamente.</p>
                 </div>
              </CardContent>
           </Card>
        </div>

        {/* Matriz de Permissões */}
        <div className="lg:col-span-9">
           <Card className="shadow-sm border-slate-200">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-6 flex flex-row items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg", roles.find(r => r.id === selectedRole)?.color)}>
                       <Shield className="w-5 h-5" />
                    </div>
                    <div>
                       <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">
                          Matriz de Permissões: {roles.find(r => r.id === selectedRole)?.label}
                       </CardTitle>
                       <CardDescription className="text-xs">Visualize e edite os módulos liberados para este perfil.</CardDescription>
                    </div>
                 </div>
                 <Button className="h-9 bg-emerald-600 hover:bg-emerald-700 gap-2 shadow-lg shadow-emerald-600/10">
                    <Save className="w-4 h-4" /> Salvar Alterações
                 </Button>
              </CardHeader>
              <CardContent className="p-0">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="bg-slate-50/80 text-[10px] text-slate-400 uppercase font-bold border-b border-slate-100">
                          <tr>
                             <th className="px-6 py-4 w-[300px]">Módulo do Sistema</th>
                             <th className="px-6 py-4 text-center">Permissão</th>
                             <th className="px-6 py-4">Contexto de Acesso</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-50">
                          {modules.map(module => (
                             <tr key={module.id} className="hover:bg-slate-50/30 transition-colors">
                                <td className="px-6 py-4">
                                   <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                         {module.icon}
                                      </div>
                                      <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tight">{module.label}</span>
                                   </div>
                                </td>
                                <td className="px-6 py-4">
                                   <div className="flex justify-center">
                                      <Checkbox 
                                        checked={permissions[selectedRole]?.[module.id] ?? false}
                                        onCheckedChange={() => togglePermission(selectedRole, module.id)}
                                        className="h-5 w-5 border-slate-300 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                                      />
                                   </div>
                                </td>
                                <td className="px-6 py-4">
                                   <div className="flex items-center gap-2">
                                      {permissions[selectedRole]?.[module.id] ? (
                                         <>
                                            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-100 text-[8px] font-bold">LEITURA</Badge>
                                            <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-100 text-[8px] font-bold">ESCRITA</Badge>
                                            <Badge variant="outline" className="bg-rose-50 text-rose-600 border-rose-100 text-[8px] font-bold">EXCLUSÃO</Badge>
                                         </>
                                      ) : (
                                         <span className="text-[10px] text-slate-300 font-bold uppercase tracking-widest italic">Acesso Negado</span>
                                      )}
                                   </div>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
