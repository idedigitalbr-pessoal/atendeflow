"use client";

import * as React from "react";
import { Search, Bell, Moon, Sun, Zap, User, MessageSquare, AlertCircle } from "lucide-react";
import { useTheme } from "next-themes";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { useNotificationStore } from "@/hooks/use-notifications";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function Topbar() {
  const { setTheme, theme } = useTheme();
  const { user } = useAuth();
  const { playNotificationSound } = useNotificationStore();

  const notifications = [
    { id: 1, title: "Menção em Nota", desc: "Alice Silva mencionou você no chat #40592", time: "2m atrás", type: "mention", icon: <User className="w-3 h-3" />, color: "bg-amber-100 text-amber-600" },
    { id: 2, title: "Novo Lead", desc: "Sistema captou novo lead via Instagram", time: "15m atrás", type: "lead", icon: <Zap className="w-3 h-3" />, color: "bg-emerald-100 text-emerald-600" },
    { id: 3, title: "Erro de Instância", desc: "Instância Matriz_Vendas desconectou", time: "1h atrás", type: "error", icon: <AlertCircle className="w-3 h-3" />, color: "bg-rose-100 text-rose-600" },
  ];

  return (
    <header className="h-16 border-b border-slate-200 bg-white sticky top-0 z-40 w-full shadow-sm">
      <div className="flex h-full items-center px-8 gap-6">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <span className="hover:text-slate-600 cursor-pointer transition-colors">Home</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-bold">Dashboard</span>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-lg group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input 
              placeholder="Pesquisa global de contatos e logs..." 
              className="pl-10 h-10 bg-slate-100 border-none rounded-xl text-sm focus-visible:ring-2 focus-visible:ring-emerald-500/20 focus-visible:bg-white transition-all shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4 pr-6 border-r border-slate-100">
            <DropdownMenu>
              <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative group hover:bg-slate-100")}>
                <Bell className="w-5 h-5 text-slate-500 group-hover:text-slate-900 transition-colors" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white ring-1 ring-rose-500/20" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0 overflow-hidden rounded-xl shadow-2xl border-slate-200">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                   <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Notificações</h4>
                   <Badge variant="secondary" className="bg-rose-100 text-rose-600 text-[9px] font-bold py-0 h-4">3 NOVAS</Badge>
                </div>
                <ScrollArea className="h-[350px]">
                   <div className="divide-y divide-slate-50">
                      {notifications.map(notif => (
                        <DropdownMenuItem key={notif.id} className="p-4 focus:bg-slate-50 cursor-pointer transition-colors block">
                           <div className="flex gap-3">
                              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm", notif.color)}>
                                 {notif.icon}
                              </div>
                              <div className="flex-1 space-y-1">
                                 <div className="flex justify-between items-center">
                                    <p className="text-[11px] font-bold text-slate-900">{notif.title}</p>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{notif.time}</span>
                                 </div>
                                 <p className="text-[10px] text-slate-500 leading-relaxed">{notif.desc}</p>
                              </div>
                           </div>
                        </DropdownMenuItem>
                      ))}
                   </div>
                </ScrollArea>
                <div className="p-2 border-t border-slate-100 bg-slate-50 text-center">
                   <Button variant="ghost" size="sm" className="w-full text-[10px] font-bold uppercase text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                      Ver todas as notificações
                   </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "group hover:bg-slate-100")}>
                <Sun className="h-5 w-5 text-slate-500 group-hover:rotate-45 transition-all dark:hidden" />
                <Moon className="h-5 w-5 text-slate-500 transition-all hidden dark:block" />
                <span className="sr-only">Alternar tema</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={() => setTheme("light")}>Claro</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>Escuro</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>Sistema</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "relative h-10 px-2 rounded-xl hover:bg-slate-100 gap-3")}>
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900 leading-none">{user?.name}</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tight mt-1">Empresa Flow</p>
              </div>
              <Avatar className="h-9 w-9 border-2 border-indigo-100 shadow-sm">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="bg-indigo-50 text-indigo-700 font-bold text-xs">{user?.name?.[0]}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-bold leading-none">{user?.name}</p>
                  <p className="text-xs leading-none text-slate-500">{user?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-sm">Configuração de Perfil</DropdownMenuItem>
              <DropdownMenuItem className="text-sm">Preferências</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-sm text-rose-600 font-semibold focus:text-rose-600 focus:bg-rose-50">
                Encerrar Sessão
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
