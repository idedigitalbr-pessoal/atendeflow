"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Phone, 
  MessageSquare, 
  Zap, 
  TrendingUp, 
  Clock, 
  User,
  Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Lead {
  id: string;
  name: string;
  phone: string;
  value: number;
  temperature: "frio" | "morno" | "quente";
  score: number;
  lastInteraction: string;
  responsible: string;
  fromWhatsapp: boolean;
  hasOpenChat: boolean;
  tags: string[];
}

export function LeadCard({ lead, onClick }: { lead: Lead, onClick?: () => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: lead.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  const tempColors = {
    frio: "bg-blue-100 text-blue-700",
    morno: "bg-amber-100 text-amber-700",
    quente: "bg-rose-100 text-rose-700"
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={cn(
        "p-3 space-y-3 cursor-pointer hover:border-emerald-200 transition-colors shadow-sm bg-white touch-none",
        isDragging && "ring-2 ring-emerald-500 border-emerald-500"
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start gap-2" {...listeners}>
        <div className="flex flex-col gap-0.5">
           <span className="text-[11px] font-bold text-slate-900 tracking-tight">{lead.name}</span>
           <div className="flex items-center gap-1">
              <Phone className="w-3 h-3 text-slate-400" />
              <span className="text-[9px] font-medium text-slate-500 leading-none">{lead.phone}</span>
           </div>
        </div>
        <Badge variant="secondary" className={cn("text-[8px] font-bold uppercase px-1.5 py-0 h-4 border-none", tempColors[lead.temperature])}>
          {lead.temperature}
        </Badge>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
           <div className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-600">
              R$ {lead.value.toLocaleString()}
           </div>
           <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-600">
              <TrendingUp className="w-3 h-3" /> {lead.score}
           </div>
        </div>
        <div className="flex items-center -space-x-1">
           {lead.fromWhatsapp && (
             <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center ring-2 ring-white">
                <Smartphone className="w-2.5 h-2.5 text-emerald-600" />
             </div>
           )}
           {lead.hasOpenChat && (
             <div className="w-4 h-4 rounded-full bg-indigo-100 flex items-center justify-center ring-2 ring-white">
                <MessageSquare className="w-2.5 h-2.5 text-indigo-600" />
             </div>
           )}
           <Avatar className="w-5 h-5 ring-2 ring-white">
              <AvatarFallback className="text-[7px] font-bold bg-slate-200">{lead.responsible[0]}</AvatarFallback>
           </Avatar>
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
         {lead.tags.slice(0, 2).map(tag => (
           <span key={tag} className="text-[8px] font-bold text-slate-400 border border-slate-100 rounded-sm px-1">
             {tag}
           </span>
         ))}
         {lead.tags.length > 2 && (
           <span className="text-[8px] font-bold text-slate-300">+{lead.tags.length - 2}</span>
         )}
      </div>

      <div className="pt-2 border-t border-slate-50 flex items-center justify-between">
         <div className="flex items-center gap-1 text-[9px] font-medium text-slate-400">
            <Clock className="w-3 h-3" /> {lead.lastInteraction}
         </div>
         <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
      </div>
    </Card>
  );
}
