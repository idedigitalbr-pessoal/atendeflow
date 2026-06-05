"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Target, 
  Bot, 
  Smartphone, 
  BarChart3, 
  Settings, 
  History,
  ShieldCheck,
  ChevronRight,
  LogOut,
  Search,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/hooks/useAuth";

const menuItems = [
  { group: "Principal", items: [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Atendimentos", href: "/atendimentos", icon: MessageSquare },
  ]},
  { group: "CRM", items: [
    { label: "Leads", href: "/crm/leads", icon: Target },
    { label: "Pipeline", href: "/crm/pipeline", icon: BarChart3 },
  ]},
  { group: "WhatsApp", items: [
    { label: "Grupos", href: "/grupos", icon: Users },
    { label: "Instâncias", href: "/whatsapp/instancias", icon: Smartphone },
  ]},
  { group: "Gestão", items: [
    { label: "Automação", href: "/chatbot", icon: Bot },
    { label: "Atendentes", href: "/atendentes", icon: ShieldCheck },
    { label: "Relatórios", href: "/relatorios", icon: BarChart3 },
    { label: "Logs", href: "/logs", icon: History },
  ]},
  { group: "Outros", items: [
    { label: "Configurações", href: "/configuracoes", icon: Settings },
  ]}
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-64 border-r border-slate-800 bg-[#0f172a] text-slate-300 flex flex-col h-screen sticky top-0 font-sans">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
          <MessageSquare className="text-white w-5 h-5 shrink-0" />
        </div>
        <span className="font-bold text-lg text-white tracking-tight">AtendeFlow</span>
      </div>

      <ScrollArea className="flex-1 px-4 py-6">
        {menuItems.map((group, i) => (
          <div key={i} className="mb-8 last:mb-0">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] mb-3 px-2">
              {group.group}
            </h3>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link key={item.href} href={item.href}>
                    <div className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm",
                      isActive 
                        ? "bg-[#1e293b] text-white border-l-2 border-emerald-500 rounded-l-none" 
                        : "hover:bg-slate-800/50 text-slate-400 hover:text-slate-100"
                    )}>
                      <item.icon className={cn(
                        "w-4 h-4 shrink-0",
                        isActive ? "text-emerald-500" : "text-slate-500 group-hover:text-slate-300"
                      )} />
                      <span className="flex-1 font-medium">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </ScrollArea>

      <div className="p-4 border-t border-slate-800 bg-[#0f172e] mt-auto">
        <div className="flex flex-col gap-2 mb-4 px-2 py-3 bg-slate-900/50 rounded-lg border border-slate-800/50">
          <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            SOCKET: CONECTADO
          </div>
          <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-500">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            API: V1.0.4
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-slate-400 hover:text-rose-400 hover:bg-rose-400/5 h-9"
          onClick={logout}
        >
          <LogOut className="w-4 h-4 mr-3" />
          Sair do Sistema
        </Button>
      </div>
    </aside>
  );
}
