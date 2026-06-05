"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  Settings, 
  Bot, 
  Lock, 
  Bell, 
  Globe, 
  Link2, 
  Cpu, 
  Smartphone, 
  Save, 
  ShieldCheck,
  Zap,
  Mail,
  Volume2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNotificationStore } from "@/hooks/use-notifications";

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState("general");
  const { playNotificationSound } = useNotificationStore();

  return (
    <div className="space-y-8 pb-12 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Configurações Gerais</h1>
          <p className="text-sm text-slate-500 font-medium">Controle todas as engrenagens do seu ecossistema de atendimento.</p>
        </div>
        <Button size="sm" className="h-9 bg-emerald-600 hover:bg-emerald-700 gap-2 font-bold uppercase transition-all shadow-lg shadow-emerald-500/10">
          <Save className="w-4 h-4" /> Salvar Tudo
        </Button>
      </div>

      <Tabs defaultValue="general" onValueChange={setActiveTab} className="flex flex-col lg:flex-row gap-8">
        <TabsList className="flex lg:flex-col items-stretch justify-start bg-transparent h-auto lg:w-64 gap-1 p-0">
          <TabsTrigger 
            value="general" 
            className="justify-start gap-3 px-4 py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-900 text-slate-500 transition-all"
          >
            <Settings className="w-4 h-4" /> Geral
          </TabsTrigger>
          <TabsTrigger 
            value="ai" 
            className="justify-start gap-3 px-4 py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-900 text-slate-500 transition-all"
          >
            <Cpu className="w-4 h-4" /> IA & Automação
          </TabsTrigger>
          <TabsTrigger 
            value="evolution" 
            className="justify-start gap-3 px-4 py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-900 text-slate-500 transition-all"
          >
            <Link2 className="w-4 h-4" /> Evolution API
          </TabsTrigger>
          <TabsTrigger 
            value="notifications" 
            className="justify-start gap-3 px-4 py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-900 text-slate-500 transition-all"
          >
            <Bell className="w-4 h-4" /> Notificações
          </TabsTrigger>
          <TabsTrigger 
            value="security" 
            className="justify-start gap-3 px-4 py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-slate-900 text-slate-500 transition-all"
          >
            <ShieldCheck className="w-4 h-4" /> Segurança
          </TabsTrigger>
        </TabsList>

        <div className="flex-1">
          <TabsContent value="general" className="m-0 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <Card className="shadow-sm border-slate-200">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Organização</CardTitle>
                <CardDescription className="text-xs">Identidade visual e preferências regionais.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-slate-500">Nome da Empresa</Label>
                    <Input placeholder="Ex: Empresa Flow" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-slate-500">Website</Label>
                    <Input placeholder="https://www.empresa.com" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-slate-500">Timezone</Label>
                    <select className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900">
                      <option>America/Sao_Paulo (UTC-03:00)</option>
                      <option>America/New_York (UTC-05:00)</option>
                      <option>Europe/London (UTC+00:00)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-slate-500">Idioma da Interface</Label>
                    <select className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900">
                      <option>Português (Brasil)</option>
                      <option>English (US)</option>
                      <option>Español</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200">
                 <CardHeader>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Suporte & Marca</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/30">
                       <div className="space-y-0.5">
                          <p className="text-sm font-bold text-slate-800">Assinatura do Agente</p>
                          <p className="text-[10px] text-slate-500">Incluir nome do atendente ao final de cada mensagem.</p>
                       </div>
                       <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/30">
                       <div className="space-y-0.5">
                          <p className="text-sm font-bold text-slate-800">White Label</p>
                          <p className="text-[10px] text-slate-500">Remover créditos &quot;Powered by Empresa Flow&quot;.</p>
                       </div>
                       <Switch />
                    </div>
                 </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai" className="m-0 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <Card className="shadow-sm border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between">
                   <div>
                      <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Provedor de IA Principal</CardTitle>
                      <CardDescription className="text-xs">Configuração das chaves de API e modelos.</CardDescription>
                   </div>
                   <Zap className="w-5 h-5 text-amber-500" />
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                         <div className="space-y-2 p-3 border rounded-xl bg-slate-900 border-none text-white">
                            <Label className="text-[10px] font-bold uppercase opacity-60">Provedor Ativo</Label>
                            <p className="text-sm font-bold">Google Gemini (Vertex AI)</p>
                         </div>
                         <div className="space-y-2 p-3 border rounded-xl border-slate-200">
                            <Label className="text-[10px] font-bold uppercase text-slate-500">Modelo Selecionado</Label>
                            <p className="text-sm font-bold">gemini-1.5-pro-high-fidelity</p>
                         </div>
                      </div>
                      <div className="space-y-2">
                         <Label className="text-xs font-bold uppercase text-slate-500">Chave de API (Secret)</Label>
                         <Input type="password" value="********************************" readOnly />
                         <p className="text-[10px] text-slate-400 font-medium">Chave criptografada no servidor via .env</p>
                      </div>
                   </div>
                </CardContent>
             </Card>

             <Card className="shadow-sm border-slate-200">
                <CardHeader>
                   <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Auto-Atendimento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/30">
                       <div className="space-y-0.5">
                          <p className="text-sm font-bold text-slate-800">Transcrição de Áudio (IA)</p>
                          <p className="text-[10px] text-slate-500">Converter áudios recebidos em texto automaticamente.</p>
                       </div>
                       <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/30">
                       <div className="space-y-0.5">
                          <p className="text-sm font-bold text-slate-800">Classificação Automática</p>
                          <p className="text-[10px] text-slate-500">IA define o setor/intensão no primeiro contato.</p>
                       </div>
                       <Switch defaultChecked />
                    </div>
                </CardContent>
             </Card>
          </TabsContent>

          <TabsContent value="evolution" className="m-0 space-y-6">
             <Card className="shadow-sm border-slate-200">
                <CardHeader>
                   <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Instalação Evolution API</CardTitle>
                   <CardDescription className="text-xs">Conectividade com o servidor de instâncias.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                       <Label className="text-xs font-bold uppercase text-slate-500">URL do Servidor</Label>
                       <Input placeholder="https://evolution.v3.seusistema.com" />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-xs font-bold uppercase text-slate-500">Global API Key</Label>
                       <Input type="password" placeholder="Chave mestra da sua API" />
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold border border-emerald-100">
                       <Globe className="w-4 h-4" />
                       Conexão estável com v3.2.0 (Stable)
                    </div>
                </CardContent>
                <CardFooter className="bg-slate-50/50 p-4 border-t border-slate-100">
                   <Button variant="outline" size="sm" className="w-full font-bold gap-2 text-indigo-600 hover:bg-indigo-50 border-indigo-200">
                     <Link2 className="w-4 h-4" /> Testar Handshake
                   </Button>
                </CardFooter>
             </Card>
          </TabsContent>

          <TabsContent value="notifications" className="m-0 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <Card className="shadow-sm border-slate-200">
                <CardHeader>
                   <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Canais de Alerta</CardTitle>
                   <CardDescription className="text-xs">Escolha como você quer ser avisado sobre eventos importantes.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {[
                      { icon: <Volume2 className="w-4 h-4" />, title: "Sons do Navegador", desc: "Alertas sonoros em tempo real.", event: "newMessage" },
                      { icon: <Smartphone className="w-4 h-4" />, title: "Notificações Push", desc: "Alertas na área de trabalho.", event: "transfer" },
                      { icon: <Mail className="w-4 h-4" />, title: "Relatórios por E-mail", desc: "Resumo diário de performance.", event: "newLead" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/10 hover:bg-slate-50/50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 text-slate-400">
                                {item.icon}
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-sm font-bold text-slate-800">{item.title}</p>
                                <p className="text-[10px] text-slate-500">{item.desc}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                           <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 px-2 text-[10px] font-bold uppercase text-indigo-600 hover:bg-indigo-50"
                            onClick={() => playNotificationSound(item.event as any)}
                           >
                             Testar
                           </Button>
                           <Switch defaultChecked />
                        </div>
                      </div>
                    ))}
                </CardContent>
             </Card>

             <Card className="shadow-sm border-slate-200">
                <CardHeader>
                   <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-800">Volume e Personalização</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="space-y-4">
                      <div className="flex justify-between items-center">
                         <Label className="text-xs font-bold uppercase text-slate-500">Volume Principal</Label>
                         <span className="text-[10px] font-bold text-slate-900">80%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
                         <div className="absolute inset-y-0 left-0 bg-indigo-600 w-[80%] rounded-full" />
                         <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-indigo-600 rounded-full shadow-md cursor-pointer" />
                      </div>
                   </div>

                   <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-xl border-dashed border-slate-200 flex flex-col items-center justify-center gap-3 text-center">
                         <div className="p-2 bg-slate-50 rounded-full">
                            <Zap className="w-5 h-5 text-slate-300" />
                         </div>
                         <p className="text-[10px] font-bold text-slate-400 uppercase leading-tight">Mock Upload de Som<br/>Personalizado (Beta)</p>
                         <Button variant="outline" size="sm" className="h-8 text-[10px] font-bold border-slate-200 uppercase">Escolher Arquivo</Button>
                      </div>
                      <div className="p-4 border rounded-xl border-dashed border-slate-200 flex flex-col items-center justify-center gap-3 text-center">
                         <div className="p-2 bg-slate-50 rounded-full">
                            <Bot className="w-5 h-5 text-slate-300" />
                         </div>
                         <p className="text-[10px] font-bold text-slate-400 uppercase leading-tight">Voz da IA (TTS)<br/>Notificações faladas</p>
                         <Switch />
                      </div>
                   </div>
                </CardContent>
             </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
