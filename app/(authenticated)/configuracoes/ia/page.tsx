"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Search, 
  Settings2, 
  BrainCircuit, 
  Cpu, 
  Zap, 
  Globe, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  History,
  MoreVertical,
  TestTube2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Thermometer,
  Layers,
  FileText,
  Edit2
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const providers = [
  { id: "1", name: "OpenAI", type: "ChatGPT", status: "active", model: "GPT-4o", tokens: "4096", temp: 0.7, color: "bg-emerald-500" },
  { id: "2", name: "Google", type: "Gemini", status: "active", model: "Gemini 1.5 Pro", tokens: "8192", temp: 1.0, color: "bg-blue-500" },
  { id: "3", name: "DeepSeek", type: "DeepSeek", status: "inactive", model: "DeepSeek-V3", tokens: "2048", temp: 0.2, color: "bg-slate-900" },
];

const assistants = [
  { id: "1", name: "Consultor de Vendas", provider: "OpenAI", model: "GPT-4o", goal: "Conversão de Leads", tone: "Profissional e Persuasivo" },
  { id: "2", name: "Suporte N1", provider: "Google", model: "Gemini 1.5 Flash", goal: "Resolução Rápida", tone: "Prestativo e Técnico" },
];

export default function IASettingsPage() {
  const [activeTab, setActiveTab] = useState("provedores");

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Inteligência Artificial</h1>
          <p className="text-sm text-slate-500 font-medium">Configure provedores de LLM e crie assistentes especializados para o seu time.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-9 border-slate-200">
            Exportar Logs
          </Button>
          <Button size="sm" className="h-9 bg-slate-900 gap-2 shadow-lg shadow-slate-900/10">
            <Plus className="w-4 h-4" /> {activeTab === 'provedores' ? 'Novo Provedor' : 'Novo Assistente'}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="provedores" onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-slate-100/50 p-1 rounded-xl h-12 w-full max-w-md border border-slate-200">
          <TabsTrigger value="provedores" className="flex-1 rounded-lg text-[10px] font-bold uppercase tracking-widest gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Cpu className="w-3.5 h-3.5" /> Provedores
          </TabsTrigger>
          <TabsTrigger value="assistentes" className="flex-1 rounded-lg text-[10px] font-bold uppercase tracking-widest gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <BrainCircuit className="w-3.5 h-3.5" /> Assistentes
          </TabsTrigger>
          <TabsTrigger value="logs" className="flex-1 rounded-lg text-[10px] font-bold uppercase tracking-widest gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <History className="w-3.5 h-3.5" /> Logs de uso
          </TabsTrigger>
        </TabsList>

        <TabsContent value="provedores" className="mt-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {providers.map(provider => (
              <Card key={provider.id} className="shadow-sm border-slate-200 overflow-hidden group">
                 <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-6">
                    <div className="flex items-center justify-between mb-2">
                       <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg", provider.color)}>
                          <Globe className="w-5 h-5" />
                       </div>
                       <Switch defaultChecked={provider.status === 'active'} />
                    </div>
                    <div className="space-y-1">
                       <CardTitle className="text-sm font-bold uppercase tracking-widest">{provider.name}</CardTitle>
                       <CardDescription className="text-xs font-medium">Tipo: {provider.type}</CardDescription>
                    </div>
                 </CardHeader>
                 <CardContent className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">Modelo Padrão</label>
                          <p className="text-[11px] font-bold text-slate-700">{provider.model}</p>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">API Key</label>
                          <p className="text-[11px] font-bold text-slate-400 line-clamp-1">••••••••••••••••</p>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">Máx Tokens</label>
                          <p className="text-[11px] font-bold text-slate-700">{provider.tokens}</p>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">Temperatura</label>
                          <p className="text-[11px] font-bold text-slate-700">{provider.temp}</p>
                       </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-50">
                       <Button variant="outline" className="flex-1 h-9 text-[10px] font-bold uppercase tracking-widest gap-2 bg-slate-50/50">
                          <TestTube2 className="w-3.5 h-3.5" /> Testar
                       </Button>
                       <Button variant="outline" size="icon" className="h-9 w-9 border-slate-200">
                          <Settings2 className="w-4 h-4 text-slate-400" />
                       </Button>
                    </div>
                 </CardContent>
              </Card>
            ))}

            <button className="border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-3 hover:border-indigo-300 hover:bg-slate-50 transition-all group">
               <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Plus className="w-6 h-6 text-slate-400 group-hover:text-indigo-500" />
               </div>
               <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Adicionar Provedor</p>
                  <p className="text-[10px] text-slate-400 px-4">Integre novas LLMs para processamento do sistema.</p>
               </div>
            </button>
          </div>
        </TabsContent>

        <TabsContent value="assistentes" className="mt-8">
           <div className="grid lg:grid-cols-2 gap-6">
              {assistants.map(assistant => (
                 <Card key={assistant.id} className="shadow-sm border-slate-200 overflow-hidden">
                    <CardHeader className="bg-indigo-50/30 border-b border-indigo-100/50 p-6 flex flex-row items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
                             <Sparkles className="w-5 h-5" />
                          </div>
                          <div>
                             <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-900">{assistant.name}</CardTitle>
                             <div className="flex items-center gap-2 mt-0.5">
                                <Badge className="bg-indigo-100 text-indigo-600 border-none text-[8px] font-bold">{assistant.provider}</Badge>
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{assistant.model}</span>
                             </div>
                          </div>
                       </div>
                       <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5 text-slate-400" /></Button>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                       <div className="space-y-4">
                          <div className="space-y-2">
                             <Label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Objetivo do Assistente</Label>
                             <p className="text-xs font-bold text-slate-700">{assistant.goal}</p>
                          </div>
                          <div className="space-y-2">
                             <Label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Tom de Voz</Label>
                             <p className="text-xs font-bold text-slate-700">{assistant.tone}</p>
                          </div>
                          <div className="space-y-2">
                             <Label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Modo de Operação</Label>
                             <div className="flex items-center gap-3">
                                <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 text-[8px] font-bold">SUGESTÃO HUMANA</Badge>
                                <Badge variant="outline" className="text-[8px] font-bold text-slate-400 border-slate-200">AUTO-RESPOSTA DESATIVADA</Badge>
                             </div>
                          </div>
                       </div>
                       
                       <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                          <Button variant="outline" className="h-10 grow mr-2 text-[10px] font-bold uppercase tracking-widest gap-2 bg-slate-50/20">
                             <FileText className="w-3.5 h-3.5 text-indigo-500" /> Base de Conhecimento
                          </Button>
                          <Button className="h-10 bg-slate-900 text-[10px] font-bold uppercase tracking-widest gap-2">
                             <Edit2 className="w-3.5 h-3.5" /> Editar Prompt
                          </Button>
                       </div>
                    </CardContent>
                 </Card>
              ))}
           </div>
        </TabsContent>

        <TabsContent value="logs" className="mt-8">
           <Card className="shadow-sm border-slate-200 overflow-hidden">
              <CardContent className="p-0">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                       <tr>
                          <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-400">Data / Assistente</th>
                          <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-400">Prompt</th>
                          <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-400">Tokens</th>
                          <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-400">Status</th>
                          <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-400 text-right">Custo Est.</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {[1,2,3,4,5].map(i => (
                          <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                             <td className="px-6 py-4">
                                <div className="flex flex-col">
                                   <span className="text-[11px] font-bold text-slate-900">Hoje, 14:32</span>
                                   <span className="text-[9px] font-bold text-indigo-500 uppercase">Consultor Vendas</span>
                                </div>
                             </td>
                             <td className="px-6 py-4">
                                <p className="text-[11px] text-slate-500 line-clamp-1 italic">&quot;Sugerir resposta para cliente interessado no plano anual...&quot;</p>
                             </td>
                             <td className="px-6 py-4">
                                <span className="text-[10px] font-bold text-slate-700">452 tokens</span>
                             </td>
                             <td className="px-6 py-4">
                                <Badge className="bg-emerald-50 text-emerald-600 border-none text-[8px] font-bold">SUCESSO</Badge>
                             </td>
                             <td className="px-6 py-4 text-right">
                                <span className="text-[10px] font-bold text-slate-400">$0.0012</span>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
