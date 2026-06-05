"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageSquare } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-accent/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
              <MessageSquare className="text-white w-6 h-6" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">AtendeFlow CRM</CardTitle>
          <CardDescription>
            Entre com suas credenciais para acessar o painel.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">E-mail</label>
            <Input type="email" placeholder="nome@empresa.com" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium leading-none">Senha</label>
              <Link href="#" className="text-xs text-primary hover:underline">Esqueceu a senha?</Link>
            </div>
            <Input type="password" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Link href="/dashboard" className="w-full">
            <Button className="w-full hover:bg-green-600 transition-colors">Entrar</Button>
          </Link>
          <p className="text-xs text-center text-muted-foreground">
            Ainda não tem uma conta? <Link href="#" className="text-primary hover:underline">Solicite um teste gratuito.</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
