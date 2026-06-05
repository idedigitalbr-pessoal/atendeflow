"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  MessageSquare, 
  Users, 
  Target, 
  BarChart3, 
  Smartphone, 
  Bot, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp,
  Cpu,
  Monitor,
  ArrowUpRight,
  ArrowDownRight,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from "recharts";

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

export default function DashboardPage() {
  const stats = [
    { label: "Atendimentos Hoje", value: "156", icon: MessageSquare, color: "text-blue-500", bg: "bg-blue-50", trend: "+12%", up: true },
    { label: "Abertos", value: "24", icon: Clock, color: "text-amber-500", bg: "bg-amber-50", trend: "Em curso", up: null },
    { label: "Aguardando", value: "12", icon: Users, color: "text-rose-500", bg: "bg-rose-50", trend: "Crítico", up: false },
    { label: "Finalizados", value: "120", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50", trend: "Taxa 94%", up: true },
  ];

  const crmStats = [
    { label: "Novos Leads", value: "45", trend: "+8", up: true },
    { label: "Leads Ganhos", value: "8", trend: "+2", up: true },
    { label: "Leads Perdidos", value: "3", trend: "-1", up: false },
    { label: "Taxa de Conv.", value: "18%", trend: "Média", up: null },
  ];

  const systemStats = [
    { label: "Atendentes", value: "12/15", sub: "Online agora", icon: Monitor },
    { label: "WhatsApps", value: "4/5", sub: "Conectados", icon: Smartphone },
    { label: "Bots Ativos", value: "8", sub: "IA Generativa", icon: Bot },
    { label: "Alertas", value: "1", sub: "Falha de conexão", icon: AlertCircle, critical: true },
  ];

  const messagesData = [
    { time: '08:00', sent: 120, received: 150 },
    { time: '10:00', sent: 250, received: 300 },
    { time: '12:00', sent: 180, received: 200 },
    { time: '14:00', sent: 300, received: 450 },
    { time: '16:00', sent: 200, received: 280 },
    { time: '18:00', sent: 150, received: 190 },
  ];

  const leadsSource = [
    { name: 'WhatsApp', value: 400 },
    { name: 'Instagram', value: 300 },
    { name: 'Site', value: 200 },
    { name: 'Indicação', value: 100 },
  ];

  return (
    <div className="space-y-8 bg-[#f8fafc] min-h-screen pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Administrativo</h1>
          <p className="text-sm text-slate-500 font-medium">Controle total sobre atendimentos, leads e performance do sistema.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 border-slate-200">
            Filtros: Hoje
          </Button>
          <Button size="sm" className="h-9 bg-slate-900 gap-2">
            Relatório PDF
          </Button>
        </div>
      </div>

      {/* Row 1: Core Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="shadow-sm border-slate-200 overflow-hidden relative group">
            <CardContent className="p-5">
              <div className="flex justify-between items-start">
                <div className={cn("p-2 rounded-xl border transition-all", stat.bg, stat.color, "border-current/10 group-hover:scale-110")}>
                  <stat.icon className="w-5 h-5" />
                </div>
                {stat.trend && (
                  <div className={cn(
                    "text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-tighter flex items-center gap-0.5",
                    stat.up === true ? "bg-emerald-50 text-emerald-600" : 
                    stat.up === false ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-500"
                  )}>
                    {stat.up === true && <ArrowUpRight className="w-3 h-3" />}
                    {stat.up === false && <ArrowDownRight className="w-3 h-3" />}
                    {stat.trend}
                  </div>
                )}
              </div>
              <div className="mt-4">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              </div>
            </CardContent>
            <div className={cn("absolute bottom-0 left-0 w-full h-1", stat.color.replace('text-', 'bg-'))} />
          </Card>
        ))}
      </div>

      {/* Row 2: Performance & CRM */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50">
            <div>
              <CardTitle className="text-sm font-bold">Fluxo de Mensagens</CardTitle>
              <CardDescription className="text-[10px]">Comparativo entre enviadas e recebidas nas últimas 24h</CardDescription>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Recebidas</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Enviadas</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={messagesData}>
                  <defs>
                    <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fontSize: 10, fontWeight: 600, fill: '#94a3b8'}} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fontSize: 10, fontWeight: 600, fill: '#94a3b8'}} 
                  />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                    labelStyle={{fontWeight: 700, fontSize: '12px'}}
                  />
                  <Area type="monotone" dataKey="received" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReceived)" strokeWidth={2} />
                  <Area type="monotone" dataKey="sent" stroke="#10b981" fillOpacity={1} fill="url(#colorSent)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="border-b border-slate-50">
            <CardTitle className="text-sm font-bold">Resumo CRM</CardTitle>
            <CardDescription className="text-[10px]">Métricas de conversão e pipe</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-50">
              {crmStats.map((c, i) => (
                <div key={i} className="px-6 py-4 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">{c.label}</span>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{c.value}</p>
                    {c.trend && (
                      <span className={cn(
                        "text-[9px] font-bold",
                        c.up === true ? "text-emerald-600" : c.up === false ? "text-rose-600" : "text-slate-400"
                      )}>
                        {c.trend}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 pt-2">
              <div className="h-[140px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={leadsSource}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {leadsSource.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {leadsSource.map((s, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}} />
                    <span className="text-[9px] font-bold text-slate-600 uppercase tracking-tighter truncate">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: System Status & Times */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {systemStats.map((sys, i) => (
          <Card key={i} className={cn("shadow-sm border-slate-200", sys.critical && "border-rose-200 bg-rose-50/10")}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                sys.critical ? "bg-rose-100 text-rose-600" : "bg-slate-100 text-slate-600"
              )}>
                <sys.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 leading-tight">{sys.value}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{sys.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Row 4: Detailed Lists & Alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-sm border-slate-200 overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4 px-6 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-600">Atendentes em Performance</CardTitle>
            <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold">RANKING COMPLETO</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3">Atendente</th>
                    <th className="px-6 py-3">Conversas</th>
                    <th className="px-6 py-3">Tempo Médio</th>
                    <th className="px-6 py-3">Nota (IA)</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { name: 'Alice Silva', count: 124, time: '2m 15s', score: 4.9, status: 'Online' },
                    { name: 'João Paulo', count: 98, time: '3m 45s', score: 4.7, status: 'Online' },
                    { name: 'Maria Eduarda', count: 156, time: '1m 50s', score: 5.0, status: 'Ocupada' },
                    { name: 'Carlos Lima', count: 45, time: '5m 12s', score: 4.2, status: 'Online' },
                  ].map((atendente, i) => (
                    <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-[10px]">
                            {atendente.name[0]}
                          </div>
                          <span className="text-xs font-bold text-slate-800">{atendente.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-600">{atendente.count}</td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-400">{atendente.time}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-emerald-600">{atendente.score}</span>
                          <div className="flex -space-x-1">
                             {[1,2,3].map(s => <div key={s} className="w-1.5 h-1.5 rounded-full bg-emerald-400" />)}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className={cn("w-1.5 h-1.5 rounded-full", atendente.status === 'Online' ? 'bg-emerald-500' : 'bg-amber-400')} />
                          <span className="text-[10px] font-bold text-slate-500 uppercase">{atendente.status}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-sm border-slate-200 bg-slate-900 border-none text-white overflow-hidden relative">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-emerald-400">Eficiência da IA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="text-4xl font-bold tracking-tighter">84.2%</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Acertos Automáticos</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase">
                  <span>Meta Semanal</span>
                  <span>90%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[84%]" />
                </div>
              </div>
              <p className="text-[10px] text-slate-400 italic">
                * Baseado em 1.2k interações filtradas pelo Gemini 1.5 Pro nas últimas 48h.
              </p>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 opacity-5 rotate-12">
               <Cpu className="w-32 h-32" />
            </div>
          </Card>

          <Card className="shadow-sm border-slate-200">
             <CardHeader className="pb-3 border-b border-slate-50">
               <CardTitle className="text-xs font-bold text-slate-500 uppercase">Alertas de Sistema</CardTitle>
             </CardHeader>
             <CardContent className="p-4 space-y-4">
               <div className="flex gap-3 items-start group">
                 <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                    <AlertCircle className="w-4 h-4" />
                 </div>
                 <div>
                   <h5 className="text-xs font-bold text-slate-900">Instância Desconectada</h5>
                   <p className="text-[10px] text-slate-500 leading-tight mt-1">O número &quot;Vendas_Matriz&quot; perdeu conexão com a Evolution API em 04/06/2026, 14:30.</p>
                   <Button variant="link" className="p-0 h-auto text-[10px] font-bold text-rose-600 mt-2">RECONECTAR AGORA</Button>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
