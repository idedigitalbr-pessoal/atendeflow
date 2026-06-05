"use client";

import { useState } from "react";
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects
} from "@dnd-kit/core";
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy,
  rectSortingStrategy
} from "@dnd-kit/sortable";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  TrendingUp, 
  Target, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LeadCard } from "@/components/crm/lead-card";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

import { LeadProfileDrawer } from "@/components/crm/lead-profile-drawer";
import { LeadForm } from "@/components/crm/lead-form";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription 
} from "@/components/ui/sheet";

const stages = [
  { id: "novo", title: "Novo Lead", color: "bg-slate-200" },
  { id: "contato", title: "Primeiro Contato", color: "bg-blue-200" },
  { id: "qualificacao", title: "Qualificação", color: "bg-amber-200" },
  { id: "proposta", title: "Proposta Enviada", color: "bg-indigo-300" },
  { id: "negociacao", title: "Negociação", color: "bg-purple-300" },
  { id: "ganho", title: "Ganho", color: "bg-emerald-300" },
  { id: "perdido", title: "Perdido", color: "bg-rose-300" },
  { id: "descartado", title: "Descartado", color: "bg-slate-400" },
];

const initialLeads = [
  { id: "l1", name: "Ricardo Almeida", phone: "+55 11 98888-7777", value: 4500, temperature: "quente", score: 85, lastInteraction: "2h atrás", responsible: "Alice", fromWhatsapp: true, hasOpenChat: true, tags: ["CONDOMÍNIO", "VIP"], stage: "novo" },
  { id: "l2", name: "Juliana Silva", phone: "+55 21 97777-6666", value: 1200, temperature: "morno", score: 62, lastInteraction: "5h atrás", responsible: "João", fromWhatsapp: true, hasOpenChat: false, tags: ["PME"], stage: "contato" },
  { id: "l3", name: "Marcos Oliveira", phone: "+55 11 96666-5555", value: 8900, temperature: "frio", score: 45, lastInteraction: "1d atrás", responsible: "Alice", fromWhatsapp: false, hasOpenChat: false, tags: ["INDUSTRIA"], stage: "qualificacao" },
];

export default function PipelinePage() {
  const [leads, setLeads] = useState(initialLeads);
  const [activeLead, setActiveLead] = useState<any>(null);
  const [isLostModalOpen, setIsLostModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const [pendingMove, setPendingMove] = useState<{ leadId: string, targetStage: string } | null>(null);
  const [reason, setReason] = useState("");
  const [observation, setObservation] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const lead = leads.find(l => l.id === active.id);
    setActiveLead(lead);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeLeadItem = leads.find(l => l.id === activeId);
    if (!activeLeadItem) return;

    const isStage = stages.some(s => s.id === overId);
    if (isStage && activeLeadItem.stage !== overId) {
       // Visual feedback or update can happen here
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      setActiveLead(null);
      return;
    }

    const leadId = active.id as string;
    const overId = over.id as string;

    let targetStage = overId;
    const targetLead = leads.find(l => l.id === overId);
    if (targetLead) {
      targetStage = targetLead.stage;
    }

    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    if (targetStage === "perdido" || targetStage === "descartado") {
      setPendingMove({ leadId, targetStage });
      setIsLostModalOpen(true);
    } else {
      if (lead.stage !== targetStage) {
        setLeads(prev => prev.map(l => l.id === leadId ? { ...l, stage: targetStage } : l));
      }
    }

    setActiveLead(null);
  };

  const confirmMove = () => {
    if (!reason || !observation || !pendingMove) return;
    
    setLeads(prev => prev.map(l => l.id === pendingMove.leadId ? { ...l, stage: pendingMove.targetStage } : l));
    setIsLostModalOpen(false);
    setPendingMove(null);
    setReason("");
    setObservation("");
  };

  const handleViewLead = (id: string) => {
     setSelectedLeadId(id);
     setIsDrawerOpen(true);
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6 overflow-hidden animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Pipeline de Vendas</h1>
          <p className="text-sm text-slate-500 font-medium">Gerencie seus leads e acompanhe o funil de conversão.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group lg:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input placeholder="Buscar lead..." className="pl-9 h-10 border-slate-200" />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 border-slate-200"><Filter className="w-4 h-4" /></Button>
          <Button className="h-10 bg-slate-900 gap-2" onClick={() => setIsFormOpen(true)}><Plus className="w-4 h-4" /> Novo Lead</Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-slate-200">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 min-w-max h-full">
            {stages.map(stage => {
              const stageLeads = leads.filter(l => l.stage === stage.id);
              const totalValue = stageLeads.reduce((acc, curr) => acc + curr.value, 0);

              return (
                <div key={stage.id} className="w-72 flex flex-col gap-3 group/stage">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex flex-col gap-0.5">
                       <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">{stage.title}</span>
                          <Badge variant="secondary" className="bg-slate-100 text-slate-500 text-[9px] font-bold h-4 w-5 flex items-center justify-center p-0">{stageLeads.length}</Badge>
                       </div>
                       <span className="text-[10px] font-bold text-emerald-600">R$ {totalValue.toLocaleString()}</span>
                    </div>
                    <button className="p-1 hover:bg-slate-100 rounded-md transition-colors opacity-0 group-hover/stage:opacity-100"><MoreVertical className="w-3.5 h-3.5 text-slate-400" /></button>
                  </div>

                  <div className={cn("flex-1 rounded-xl p-2 bg-slate-100/50 border border-slate-100/50 space-y-3 min-h-[400px] overflow-y-auto scrollbar-none transition-colors", stage.color.replace('bg-', 'border-'))}>
                    <SortableContext 
                      id={stage.id}
                      items={stageLeads.map(l => l.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {stageLeads.map(lead => (
                        <LeadCard key={lead.id} lead={lead as any} onClick={() => handleViewLead(lead.id)} />
                      ))}
                    </SortableContext>
                    
                    <button 
                        onClick={() => setIsFormOpen(true)}
                        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:border-emerald-200 hover:text-emerald-600 hover:bg-white transition-all group"
                    >
                       <Plus className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" /> Adicionar Lead
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <DragOverlay dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: {
                  opacity: '0.4',
                },
              },
            }),
          }}>
            {activeLead ? (
              <div className="rotate-2 scale-105 shadow-2xl">
                <LeadCard lead={activeLead} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Sheet para Novo Lead */}
      <Sheet open={isFormOpen} onOpenChange={setIsFormOpen}>
         <SheetContent className="sm:max-w-xl overflow-y-auto w-full">
            <SheetHeader className="mb-6">
               <SheetTitle className="text-xl font-bold uppercase tracking-tight">Novo Lead</SheetTitle>
               <SheetDescription>Preencha os dados abaixo para cadastrar um novo lead no CRM.</SheetDescription>
            </SheetHeader>
            <LeadForm onSuccess={() => setIsFormOpen(false)} />
         </SheetContent>
      </Sheet>

      {/* Drawer do Perfil */}
      <LeadProfileDrawer 
        leadId={selectedLeadId} 
        open={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
      />

      {/* Modal de Motivo de Perda/Descarte */}
      <Dialog open={isLostModalOpen} onOpenChange={setIsLostModalOpen}>
         <DialogContent className="sm:max-w-md">
            <DialogHeader>
               <DialogTitle className="flex items-center gap-2 text-rose-600">
                  <AlertCircle className="w-5 h-5" /> Movendo para {pendingMove?.targetStage === 'perdido' ? 'Perdido' : 'Descartado'}
               </DialogTitle>
               <DialogDescription className="text-xs">
                  Para controle de métricas, é obrigatório informar o motivo desta ação.
               </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
               <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500">Motivo Principal</Label>
                  <Select value={reason} onValueChange={setReason}>
                     <SelectTrigger>
                        <SelectValue placeholder="Selecione um motivo..." />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="sem_interesse">Sem Interesse</SelectItem>
                        <SelectItem value="sem_orcamento">Sem Orçamento</SelectItem>
                        <SelectItem value="nao_respondeu">Não Respondeu</SelectItem>
                        <SelectItem value="concorrente">Comprou de Concorrente</SelectItem>
                        <SelectItem value="dados_invalidos">Dados Inválidos</SelectItem>
                        <SelectItem value="duplicado">Atendimento Duplicado</SelectItem>
                        <SelectItem value="fora_perfil">Fora do Perfil</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase text-slate-500">Observações Adicionais</Label>
                  <Textarea 
                    placeholder="Descreva brevemente o que aconteceu..." 
                    className="min-h-[100px]"
                    value={observation}
                    onChange={(e) => setObservation(e.target.value)}
                  />
               </div>
            </div>
            <DialogFooter>
               <Button variant="ghost" onClick={() => setIsLostModalOpen(false)}>Cancelar</Button>
               <Button 
                className="bg-rose-600 hover:bg-rose-700 font-bold" 
                onClick={confirmMove}
                disabled={!reason || !observation}
               >
                  Confirmar Perda
               </Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
    </div>
  );
}
