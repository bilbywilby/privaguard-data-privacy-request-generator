import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Database, ArrowRight, CheckCircle2, Filter, Shield, AlertTriangle, FileText, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Service, ServiceDifficulty, DeletionMethod } from '@shared/types';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
export function HomePage() {
  const navigate = useNavigate();
  const searchQuery = useAppStore(s => s.searchQuery);
  const setSearchQuery = useAppStore(s => s.setSearchQuery);
  const difficultyFilter = useAppStore(s => s.difficultyFilter);
  const setDifficultyFilter = useAppStore(s => s.setDifficultyFilter);
  const methodFilter = useAppStore(s => s.methodFilter);
  const setMethodFilter = useAppStore(s => s.setMethodFilter);
  const requiresDocsFilter = useAppStore(s => s.requiresDocsFilter);
  const setRequiresDocsFilter = useAppStore(s => s.setRequiresDocsFilter);
  const { data, isLoading } = useQuery({
    queryKey: ['services', searchQuery, difficultyFilter, methodFilter, requiresDocsFilter],
    queryFn: () => {
      let url = `/api/services?q=${encodeURIComponent(searchQuery)}`;
      if (methodFilter && methodFilter !== 'All') url += `&method=${methodFilter}`;
      if (requiresDocsFilter) url += `&noDocs=true`;
      return api<{ items: Service[] }>(url);
    },
  });
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => api<{ total: number, verified: number, accuracy: number, reachable: number, fastWait: number }>('/api/stats'),
  });
  const services = data?.items ?? [];
  const filteredServices = services.filter(s =>
    (!difficultyFilter || difficultyFilter === "All" || s.difficulty === difficultyFilter)
  );
  const copyOneLiner = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    toast.success("Instructions copied!");
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-16 pb-12 md:pt-24 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-display font-bold tracking-tight">
            Reclaim your <span className="text-gradient">digital footprint</span>
          </motion.h1>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                className="h-14 pl-12 pr-4 text-lg shadow-lg border-2 focus:border-primary transition-all"
                placeholder="Search for Facebook, Amazon, Acxiom..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 p-4 bg-muted/30 rounded-2xl border">
              <div className="flex items-center gap-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Difficulty</Label>
                <Select value={difficultyFilter || "All"} onValueChange={(v) => setDifficultyFilter(v === "All" ? null : v)}>
                  <SelectTrigger className="w-32 bg-background"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">Any</SelectItem>
                    {Object.values(ServiceDifficulty).map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Method</Label>
                <Select value={methodFilter || "All"} onValueChange={(v) => setMethodFilter(v === "All" ? null : v)}>
                  <SelectTrigger className="w-32 bg-background"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">Any</SelectItem>
                    {Object.values(DeletionMethod).map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-4 border-l pl-4">
                <div className="flex items-center space-x-2">
                  <Switch id="no-docs" checked={!!requiresDocsFilter} onCheckedChange={setRequiresDocsFilter} />
                  <Label htmlFor="no-docs" className="text-xs font-medium">No Docs Req.</Label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-48 w-full rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Card key={service.id} className="group hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col" onClick={() => navigate(`/service/${service.id}`)}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-[10px] uppercase">{service.difficulty}</Badge>
                    <div className="flex gap-1">
                      {service.verification_required && <Badge variant="secondary" className="text-[10px] gap-1"><AlertTriangle className="h-2 w-2" /> Verified ID</Badge>}
                      {service.requires_documents && <Badge variant="destructive" className="text-[10px] gap-1"><FileText className="h-2 w-2" /> Docs Req.</Badge>}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center gap-2">
                    {service.name}
                  </CardTitle>
                  <CardDescription className="text-xs font-mono">
                    {service.domain}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-2">
                  <p className="text-sm text-muted-foreground line-clamp-1 italic">{service.one_liner}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{service.description}</p>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t pt-3 flex justify-between items-center text-xs">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] gap-1" onClick={(e) => copyOneLiner(e, service.one_liner)}>
                      <Copy className="h-3 w-3" /> Copy Guide
                    </Button>
                  </div>
                  <div className="flex items-center gap-1 font-bold text-primary">Details <ArrowRight className="h-3 w-3" /></div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}