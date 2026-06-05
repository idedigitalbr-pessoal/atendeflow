"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { 
  User, 
  Phone, 
  Mail, 
  Building2, 
  TrendingUp, 
  MessageCircle,
  Tag as TagIcon,
  Search,
  CheckCircle2
} from "lucide-react";

const leadSchema = z.object({
  name: z.string().min(3, "Nome muito curto"),
  phone: z.string().min(10, "Telefone inválido"),
  email: z.string().email("E-mail inválido").optional().or(z.literal("")),
  company: z.string().optional(),
  origin: z.string().min(1, "Origem obrigatória"),
  value: z.coerce.number().min(0),
  temperature: z.enum(["frio", "morno", "quente"]),
  responsible: z.string().min(1, "Responsável obrigatório"),
  tags: z.string().optional(),
});

export function LeadForm({ initialData, onSuccess }: { initialData?: any, onSuccess: () => void }) {
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(leadSchema),
    defaultValues: initialData || {
      temperature: "morno",
      origin: "Direct",
      value: 0
    }
  });

  const onSubmit = (data: any) => {
    console.log("Saving Lead:", data);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
      <div className="grid grid-cols-2 gap-4">
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Nome do Lead</Label>
            <div className="relative">
               <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input {...register("name")} placeholder="Ex: Rodrigo Santos" className="pl-9" />
            </div>
            {errors.name && <p className="text-[10px] text-rose-500 font-bold">{errors.name.message as string}</p>}
         </div>
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">WhatsApp / Telefone</Label>
            <div className="relative">
               <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input {...register("phone")} placeholder="+55 11 99999-9999" className="pl-9" />
            </div>
            {errors.phone && <p className="text-[10px] text-rose-500 font-bold">{errors.phone.message as string}</p>}
         </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">E-mail Corporativo</Label>
            <div className="relative">
               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input {...register("email")} type="email" placeholder="contato@empresa.com" className="pl-9" />
            </div>
         </div>
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Empresa / Negócio</Label>
            <div className="relative">
               <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input {...register("company")} placeholder="Ex: Tech Solutions" className="pl-9" />
            </div>
         </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Origem do Lead</Label>
            <Select onValueChange={(val) => setValue("origin", val)} defaultValue={watch("origin")}>
               <SelectTrigger>
                  <SelectValue placeholder="Selecione..." />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="Instagram">Instagram</SelectItem>
                  <SelectItem value="Facebook">Facebook</SelectItem>
                  <SelectItem value="Google">Google Ads</SelectItem>
                  <SelectItem value="WhatsApp">WhatsApp Direto</SelectItem>
                  <SelectItem value="Indicacao">Indicação</SelectItem>
                  <SelectItem value="Site">Site Institucional</SelectItem>
                  <SelectItem value="Direct">Prospecção Direta</SelectItem>
               </SelectContent>
            </Select>
         </div>
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Valor Estimado (R$)</Label>
            <div className="relative">
               <TrendingUp className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input {...register("value")} type="number" placeholder="0,00" className="pl-9" />
            </div>
         </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Temperatura</Label>
            <div className="flex gap-2">
               {["frio", "morno", "quente"].map((t) => (
                  <button
                     key={t}
                     type="button"
                     onClick={() => setValue("temperature", t as any)}
                     className={cn(
                        "flex-1 py-2 rounded-lg text-[10px] font-bold uppercase border transition-all",
                        watch("temperature") === t 
                           ? t === 'frio' ? "bg-blue-50 border-blue-200 text-blue-600" : t === 'morno' ? "bg-amber-50 border-amber-200 text-amber-600" : "bg-rose-50 border-rose-200 text-rose-600"
                           : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                     )}
                  >
                     {t}
                  </button>
               ))}
            </div>
         </div>
         <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Responsável</Label>
            <Select onValueChange={(val) => setValue("responsible", val)} defaultValue={watch("responsible")}>
               <SelectTrigger>
                  <SelectValue placeholder="Selecione..." />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="Alice">Alice Silva</SelectItem>
                  <SelectItem value="Joao">João Pedro</SelectItem>
                  <SelectItem value="Maria">Maria Eduarda</SelectItem>
               </SelectContent>
            </Select>
         </div>
      </div>

      <div className="space-y-2">
         <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tags (Separadas por vírgula)</Label>
         <div className="relative">
            <TagIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input {...register("tags")} placeholder="Ex: VIP, CONDOMÍNIO, URGENTE" className="pl-9" />
         </div>
      </div>

      <div className="space-y-2">
         <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Observações Iniciais</Label>
         <Textarea placeholder="Descreva o contexto do lead..." className="min-h-[100px]" />
      </div>

      <Button type="submit" className="w-full h-12 bg-slate-900 group font-bold uppercase tracking-widest text-[11px] shadow-lg shadow-slate-900/10">
         Salvar Lead <CheckCircle2 className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
      </Button>
    </form>
  );
}
