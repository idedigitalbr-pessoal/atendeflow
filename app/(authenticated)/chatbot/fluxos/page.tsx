"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  HelpCircle, 
  ListFilter, 
  GitBranch, 
  User, 
  Mail, 
  Phone, 
  Target, 
  BrainCircuit, 
  UserPlus, 
  Tag as TagIcon, 
  Headset, 
  Flag,
  Plus,
  ArrowRight,
  MoreVertical,
  X,
  Save,
  Play,
  Zap,
  Layout
} from "lucide-react";
import { motion, Reorder } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

const blockTypes = [
  { id: "msg", label: "Mensagem", icon: MessageSquare, color: "bg-blue-500", desc: "Texto simples" },
  { id: "ask", label: "Pergunta", icon: HelpCircle, color: "bg-indigo-500", desc: "Coletar resposta" },
  { id: "choice", label: "Múltipla Escolha", icon: ListFilter, color: "bg-purple-500", desc: "Link de opções" },
  { id: "cond", label: "Condição", icon: GitBranch, color: "bg-amber-500", desc: "Se / Senão" },
  { id: "name", label: "Capturar Nome", icon: User, color: "bg-emerald-500", desc: "Salva no lead" },
  { id: "email", label: "Capturar E-mail", icon: Mail, color: "bg-emerald-500", desc: "Salva no lead" },
  { id: "phone", label: "Capturar Telefone", icon: Phone, color: "bg-emerald-500", desc: "Salva no lead" },
  { id: "interest", label: "Interesse", icon: Target, color: "bg-rose-500", desc: "Salva no lead" },
  { id: "ai", label: "IA Gemini", icon: BrainCircuit, color: "bg-slate-900", desc: "Resposta Inteligente" },
  { id: "lead", label: "Criar Lead", icon: UserPlus, color: "bg-cyan-500", desc: "Salva no CRM" },
  { id: "tag", label: "Adicionar Tag", icon: TagIcon, color: "bg-orange-500", desc: "Organização" },
  { id: "handoff", label: "Transf. Humano", icon: Headset, color: "bg-rose-600", desc: "Para fila de espera" },
  { id: "end", label: "Finalizar", icon: Flag, color: "bg-slate-400", desc: "Encerra chat" },
];

export default function FlowEditorPage() {
  const [items, setItems] = useState([
    { id: "1", type: "msg", content: "Olá! Seja bem-vindo ao nosso atendimento." },
    { id: "2", type: "name", content: "Como posso te chamar?" },
    { id: "3", type: "ai", content: "Analisando contexto..." },
    { id: "4", type: "handoff", content: "Transferindo para um consultor especializado." },
  ]);

  const addBlock = (typeId: string) => {
    const block = blockTypes.find(b => b.id === typeId);
    if (!block) return;
    
    setItems(prev => [
      ...prev,
      { 
        id: Date.now().toString(), 
        type: typeId, 
        content: block.label === "Mensagem" ? "Escreva sua mensagem aqui..." : `Configurar ${block.label.toLowerCase()}`
      }
    ]);
  };

  const removeBlock = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col animate-in fade-in duration-500 overflow-hidden">
      {/* Header do Editor */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white p-4 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/chatbot">
             <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400"><X className="w-5 h-5" /></Button>
          </Link>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <div className="flex items-center gap-2">
               <h1 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Fluxo: Atendimento Prime</h1>
               <Badge variant="outline" className="text-[8px] font-bold uppercase py-0 leading-none h-4 border-emerald-200 text-emerald-600">Publicado</Badge>
            </div>
            <p className="text-[10px] font-medium text-slate-400">Última alteração hoje às 14:30</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-9 gap-2 font-bold uppercase text-[10px] tracking-widest">
            <Play className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" /> Testar Chat
          </Button>
          <Button size="sm" className="h-9 bg-slate-900 gap-2 shadow-lg shadow-slate-900/10 uppercase text-[10px] font-bold tracking-widest px-6">
            <Save className="w-4 h-4" /> Salvar Alterações
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar de Blocos */}
        <div className="w-72 border-r border-slate-200 bg-slate-50/30 overflow-y-auto p-4 space-y-6">
          <div className="space-y-4">
             <div className="flex items-center gap-2 mb-2">
                <Layout className="w-4 h-4 text-slate-400" />
                <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Componentes</h2>
             </div>
             <div className="grid grid-cols-1 gap-2">
                {blockTypes.map((block) => (
                   <button
                      key={block.id}
                      onClick={() => addBlock(block.id)}
                      className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-200 hover:shadow-md transition-all group text-left"
                   >
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm", block.color)}>
                         <block.icon className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                         <span className="text-[11px] font-bold text-slate-900 leading-none">{block.label}</span>
                         <span className="text-[9px] font-medium text-slate-400 leading-none">{block.desc}</span>
                      </div>
                      <Plus className="w-3.5 h-3.5 ml-auto text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </button>
                ))}
             </div>
          </div>

          <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-3">
             <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-500" />
                <span className="text-[10px] font-bold uppercase tracking-tight text-indigo-700 font-mono">Dica Pro</span>
             </div>
             <p className="text-[10px] font-medium text-indigo-600 leading-relaxed italic">
                Use o bloco de <strong>Condição</strong> para segmentar leads qualificados de curiosos automaticamente.
             </p>
          </div>
        </div>

        {/* Canvas do Editor */}
        <div className="flex-1 overflow-y-auto bg-slate-50 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] p-12">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-4">
             {/* Bloco de Início */}
             <div className="w-48 py-3 rounded-full bg-slate-900 text-white text-center text-[10px] font-bold uppercase tracking-widest shadow-xl mb-4 relative">
                Início do Fluxo
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-slate-900" />
             </div>

             <Reorder.Group axis="y" values={items} onReorder={setItems} className="w-full space-y-4">
                {items.map((item) => {
                   const config = blockTypes.find(b => b.id === item.type);
                   if (!config) return null;
                   
                   return (
                      <Reorder.Item key={item.id} value={item} className="relative group">
                         <div className="flex flex-col items-center">
                            <div className="w-full bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group/card">
                               <div className={cn("absolute left-0 top-0 bottom-0 w-1", config.color)} />
                               <div className="p-4 flex items-start gap-4">
                                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/5", config.color)}>
                                     <config.icon className="w-5 h-5" />
                                  </div>
                                  <div className="flex-1 space-y-1 pt-0.5">
                                     <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{config.label}</span>
                                        <div className="flex items-center gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                                           <Button 
                                             variant="ghost" 
                                             size="icon" 
                                             className="h-7 w-7 text-slate-400 hover:text-rose-500"
                                             onClick={() => removeBlock(item.id)}
                                           >
                                              <X className="w-3.5 h-3.5" />
                                           </Button>
                                           <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-400 cursor-grab active:cursor-grabbing">
                                              <MoreVertical className="w-3.5 h-3.5" />
                                           </Button>
                                        </div>
                                     </div>
                                     <textarea 
                                       className="w-full text-xs font-medium text-slate-700 bg-transparent border-none focus:ring-0 p-0 resize-none min-h-[40px]"
                                       defaultValue={item.content}
                                     />
                                  </div>
                               </div>
                            </div>
                            {/* Connector Line */}
                            <div className="h-8 w-0.5 bg-slate-300 relative">
                               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-[4px] border-transparent border-t-slate-300" />
                            </div>
                         </div>
                      </Reorder.Item>
                   );
                })}
             </Reorder.Group>

             {/* Botão Flutuante de Adicionar no Fim */}
             <button 
               onClick={() => addBlock("msg")}
               className="group flex flex-col items-center gap-2 mt-4"
             >
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 group-hover:border-indigo-500 group-hover:text-indigo-500 transition-all group-hover:rotate-90">
                   <Plus className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 opacity-0 group-hover:opacity-100 transition-all">Adicionar Bloco</span>
             </button>

             {/* Bloco de Final */}
             <div className="w-48 py-3 rounded-full bg-slate-100 border border-slate-200 text-slate-400 text-center text-[10px] font-bold uppercase tracking-widest mt-8">
                Fim do Fluxo
             </div>
          </div>
        </div>

        {/* Sidebar de Configuração do Bloco */}
        <div className="w-80 border-l border-slate-200 bg-white p-6 space-y-6 overflow-y-auto">
           <div className="space-y-1">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Propriedades</h2>
              <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Configuração Avançada</p>
           </div>

           <div className="p-4 bg-slate-50 rounded-2xl space-y-4 border border-slate-100">
              <p className="text-[11px] font-medium text-slate-500 leading-relaxed text-center py-8 italic">
                 Selecione um bloco no canvas para editar suas propriedades específicas.
              </p>
           </div>

           <div className="space-y-4 pt-6 border-t border-slate-50">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Atalhos Rápidos</h3>
              <div className="space-y-2">
                 <Button variant="outline" className="w-full justify-start h-10 text-[11px] font-bold gap-3 border-slate-100 bg-slate-50/50">
                    <UserPlus className="w-4 h-4 text-emerald-500" /> Criar Lead no CRM
                 </Button>
                 <Button variant="outline" className="w-full justify-start h-10 text-[11px] font-bold gap-3 border-slate-100 bg-slate-50/50">
                    <TagIcon className="w-4 h-4 text-orange-500" /> Aplicar Tag Automática
                 </Button>
                 <Button variant="outline" className="w-full justify-start h-10 text-[11px] font-bold gap-3 border-slate-100 bg-slate-50/50">
                    <Headset className="w-4 h-4 text-rose-500" /> Alertar Equipe Humana
                 </Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
