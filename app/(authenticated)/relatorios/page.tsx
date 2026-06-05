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
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { 
  Download, 
  FileText, 
  Mail, 
  Filter, 
  Calendar, 
  Users, 
  LayoutGrid, 
  TrendingUp, 
  Clock, 
  MessageSquare, 
  Zap, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChartIcon,
  BrainCircuit,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const dataAtendimentos = [
  { name: "Seg", total: 400, res: 240 },
  { name: "Ter", total: 300, res: 139 },
  { name: "Qua", total: 200, res: 980 },
  { name: "Qui", total: 278, res: 390 },
  { name: "Sex", total: 189, res: 480 },
  { name: "Sab", total: 239, res: 380 },
  { name: "Dom", total: 349, res: 430 },
];

const dataFunil = [
  { stage: "Lead", count: 1200 },
  { stage: "Morno", count: 800 },
  { stage: "Quente", count: 450 },
  { stage: "Proposta", count: 200 },
  { stage: "Fechado", count: 85 },
];

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#f43f5e", "#64748b"];

export default function ReportsPage() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = (type: string) => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Relatórios Inteligentes</h1>
          <p className="text-sm text-slate-500 font-medium">Analise a performance do seu atendimento e conversão em tempo real.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" size="sm" onClick={() => handleExport('pdf')} className="h-10 border-slate-200 gap-2 font-bold uppercase text-[10px] tracking-widest bg-white">
              <FileText className="w-4 h-4 text-rose-500" /> Exportar PDF
           </Button>
           <Button variant="outline" size="sm" onClick={() => handleExport('csv')} className="h-10 border-slate-200 gap-2 font-bold uppercase text-[10px] tracking-widest bg-white">
              <Download className="w-4 h-4 text-emerald-500" /> Exportar CSV
           </Button>
           <Button size="sm" className="h-10 bg-slate-900 gap-2 shadow-lg shadow-slate-900/10 uppercase text-[10px] font-bold tracking-widest px-6 text-white group">
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" /> Enviar por E-mail
           </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card className="shadow-sm border-slate-200 bg-slate-50/50">
         <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
               <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Período</Label>
                  <Select defaultValue="7d">
                     <SelectTrigger className="h-9 bg-white border-slate-200 text-xs font-bold">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="24h">Últimas 24h</SelectItem>
                        <SelectItem value="7d">Últimos 7 dias</SelectItem>
                        <SelectItem value="30d">Últimos 30 dias</SelectItem>
                        <SelectItem value="year">Histórico Completo</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Atendente</Label>
                  <Select defaultValue="todos">
                     <SelectTrigger className="h-9 bg-white border-slate-200 text-xs font-bold">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="1">Alice Silva</SelectItem>
                        <SelectItem value="2">João Pedro</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Setor</Label>
                  <Select defaultValue="todos">
                     <SelectTrigger className="h-9 bg-white border-slate-200 text-xs font-bold">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="vendas">Vendas</SelectItem>
                        <SelectItem value="suporte">Suporte</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</Label>
                  <Select defaultValue="todos">
                     <SelectTrigger className="h-9 bg-white border-slate-200 text-xs font-bold">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="ativo">Ativo</SelectItem>
                        <SelectItem value="resolvido">Resolvido</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div className="flex items-end lg:col-span-2">
                  <Button className="h-9 w-full bg-indigo-600 gap-2 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-indigo-600/10 text-white">
                     <Filter className="w-3.5 h-3.5" /> Aplicar Filtros
                  </Button>
               </div>
            </div>
         </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <Card className="shadow-sm border-slate-200">
            <CardContent className="p-6">
               <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                     <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 font-bold text-[11px]">
                     <ArrowUpRight className="w-3 h-3" /> +12.5%
                  </div>
               </div>
               <h3 className="text-2xl font-bold text-slate-900">4.520</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Total Atendimentos</p>
            </CardContent>
         </Card>
         <Card className="shadow-sm border-slate-200">
            <CardContent className="p-6">
               <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                     <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-rose-500 font-bold text-[11px]">
                     <ArrowDownRight className="w-3 h-3" /> -8%
                  </div>
               </div>
               <h3 className="text-2xl font-bold text-slate-900">4m 12s</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Tempo Médio Resposta</p>
            </CardContent>
         </Card>
         <Card className="shadow-sm border-slate-200">
            <CardContent className="p-6">
               <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                     <Target className="w-5 h-5" />
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-600 border-none text-[9px] font-bold tracking-tight">ÓTIMO</Badge>
               </div>
               <h3 className="text-2xl font-bold text-slate-900">24m</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Tempo Médio Resolução</p>
            </CardContent>
         </Card>
         <Card className="shadow-sm border-slate-200">
            <CardContent className="p-6">
               <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                     <Zap className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 font-bold text-[11px]">
                     <ArrowUpRight className="w-3 h-3" /> +5.2%
                  </div>
               </div>
               <h3 className="text-2xl font-bold text-slate-900">850</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Geração de Leads</p>
            </CardContent>
         </Card>
      </div>

      {/* Gráficos */}
      <div className="grid lg:grid-cols-2 gap-6">
         <Card className="shadow-sm border-slate-200">
            <CardHeader className="p-6 border-b border-slate-50">
               <div className="flex items-center justify-between">
                  <div className="space-y-1">
                     <CardTitle className="text-sm font-bold uppercase tracking-widest">Volume Diário</CardTitle>
                     <CardDescription className="text-xs">Atendimentos vs Resoluções por dia da semana.</CardDescription>
                  </div>
                  <BarChart3 className="w-5 h-5 text-indigo-500" />
               </div>
            </CardHeader>
            <CardContent className="p-6 h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dataAtendimentos}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                     <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} 
                        dy={10}
                     />
                     <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} 
                     />
                     <RechartsTooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        labelStyle={{ fontWeight: 800, fontSize: '12px', color: '#1e293b' }}
                     />
                     <Bar dataKey="total" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={24} name="Total Chats" />
                     <Bar dataKey="res" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} name="Resolvidos" />
                  </BarChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>

         <Card className="shadow-sm border-slate-200">
            <CardHeader className="p-6 border-b border-slate-50">
               <div className="flex items-center justify-between">
                  <div className="space-y-1">
                     <CardTitle className="text-sm font-bold uppercase tracking-widest">Conversão do Funil</CardTitle>
                     <CardDescription className="text-xs">Taxa de evolução dos leads por etapa.</CardDescription>
                  </div>
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
               </div>
            </CardHeader>
            <CardContent className="p-6 h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dataFunil}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                     <XAxis 
                        dataKey="stage" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} 
                        dy={10}
                     />
                     <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} 
                     />
                     <RechartsTooltip />
                     <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="#10b981" 
                        strokeWidth={3} 
                        dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} 
                        activeDot={{ r: 6 }} 
                        name="Leads"
                     />
                  </LineChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
         <Card className="shadow-sm border-slate-200 lg:col-span-1">
            <CardHeader className="p-6 border-b border-slate-50">
               <CardTitle className="text-sm font-bold uppercase tracking-widest">Origem dos Leads</CardTitle>
            </CardHeader>
            <CardContent className="p-6 h-[250px]">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie
                        data={[
                           { name: 'Instagram', value: 400 },
                           { name: 'Google Ads', value: 300 },
                           { name: 'Whats Direct', value: 300 },
                           { name: 'Site', value: 200 },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                     >
                        {[0,1,2,3].map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Pie>
                     <RechartsTooltip />
                  </PieChart>
               </ResponsiveContainer>
               <div className="flex flex-wrap justify-center gap-4 mt-2">
                  {['Instagram', 'Google Ads', 'Whats Direct', 'Site'].map((label, i) => (
                     <div key={label} className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter">{label}</span>
                     </div>
                  ))}
               </div>
            </CardContent>
         </Card>

         <Card className="shadow-sm border-slate-200 lg:col-span-2 overflow-hidden">
            <CardHeader className="p-6 border-b border-slate-50 flex flex-row items-center justify-between">
               <CardTitle className="text-sm font-bold uppercase tracking-widest">Atendimento por Atendente</CardTitle>
               <Users className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent className="p-0">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50 text-[10px] text-slate-400 uppercase font-bold">
                     <tr>
                        <th className="px-6 py-4">Nome do Atendente</th>
                        <th className="px-6 py-4">Total Atend.</th>
                        <th className="px-6 py-4">T.M.R.</th>
                        <th className="px-6 py-4">Satisfação</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {[
                        { name: "Alice Silva", total: 125, tmr: "2m 30s", sat: "98%" },
                        { name: "João Pedro", total: 98, tmr: "5m 12s", sat: "92%" },
                        { name: "Maria Eduarda", total: 142, tmr: "1m 45s", sat: "99%" },
                        { name: "Carlos Lima", total: 85, tmr: "8m 20s", sat: "85%" },
                     ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                           <td className="px-6 py-4 text-[11px] font-bold text-slate-900 uppercase tracking-tight">{row.name}</td>
                           <td className="px-6 py-4 text-[11px] font-bold text-slate-500">{row.total}</td>
                           <td className="px-6 py-4 text-[11px] font-bold text-slate-500">{row.tmr}</td>
                           <td className="px-6 py-4">
                              <Badge className="bg-emerald-50 text-emerald-600 border-none text-[9px] font-bold">{row.sat}</Badge>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </CardContent>
         </Card>
      </div>

      {/* Análise da IA */}
      <Card className="shadow-lg border-indigo-200 bg-indigo-50/30 overflow-hidden relative">
         <div className="absolute top-0 right-0 p-8 opacity-10">
            <BrainCircuit className="w-48 h-48 text-indigo-400 rotate-12" />
         </div>
         <CardHeader className="p-8 pb-4 relative z-10">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                  <Sparkles className="w-5 h-5" />
               </div>
               <div>
                  <CardTitle className="text-lg font-bold tracking-tight text-indigo-950 uppercase">Analysis AI Copilot</CardTitle>
                  <CardDescription className="text-xs font-medium text-indigo-600/80">Inteligência artificial analisando seus dados de atendimento.</CardDescription>
               </div>
            </div>
         </CardHeader>
         <CardContent className="p-8 pt-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
               <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-white border border-indigo-100 shadow-sm space-y-3">
                     <div className="flex items-center gap-2 text-indigo-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-widest">Insight Principal</span>
                     </div>
                     <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        Seu volume de atendimento nas quartas-feiras aumentou <span className="text-indigo-600 font-bold">42%</span> nas últimas 4 semanas. Recomendamos alocar mais 2 atendentes no turno da tarde para manter o T.M.R. abaixo de 2 minutos.
                     </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-white border border-indigo-100 shadow-sm space-y-3">
                     <div className="flex items-center gap-2 text-emerald-600">
                        <Target className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-widest">Oportunidade de Conversão</span>
                     </div>
                     <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        Identificamos que leads originados do <span className="text-emerald-600 font-bold">Instagram</span> têm 15% mais chance de fechamento se respondidos em menos de 5 minutos.
                     </p>
                  </div>
               </div>
               <div className="p-6 rounded-2xl bg-indigo-900 text-white space-y-6 shadow-2xl shadow-indigo-900/20">
                  <div className="space-y-1">
                     <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-300">Resumo Executivo (IA)</span>
                     <h4 className="text-xl font-bold tracking-tight">Performance Excepcional</h4>
                  </div>
                  <p className="text-sm text-indigo-100/80 leading-relaxed italic">
                     &quot;O sistema apresenta estabilidade na resolução de tickets. A Maria Eduarda destaca-se como a operadora mais eficiente do período. Sugerimos a automação das dúvidas frequentes de &apos;Preços&apos; para reduzir a carga operacional em 22%.&quot;
                  </p>
                  <Button className="w-full bg-white text-indigo-900 font-bold uppercase text-[10px] tracking-widest h-11 hover:bg-indigo-50">
                     Gerar Relatório Detalhado com IA
                  </Button>
               </div>
            </div>
         </CardContent>
      </Card>

      {/* Relatórios Adicionais */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
         {[
            { label: "Relatório de Chatbots", icon: Zap, color: "text-amber-500" },
            { label: "Relatório de IA", icon: BrainCircuit, color: "text-indigo-500" },
            { label: "Transferências", icon: LayoutGrid, color: "text-slate-500" },
            { label: "Grupos Ativos", icon: Users, color: "text-emerald-500" },
            { label: "Menções Internas", icon: MessageSquare, color: "text-rose-500" },
         ].map((report) => (
            <Button key={report.label} variant="outline" className="h-20 flex flex-col gap-2 border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50 group">
               <report.icon className={cn("w-5 h-5", report.color)} />
               <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-900">{report.label}</span>
            </Button>
         ))}
      </div>
    </div>
  );
}
