import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Search, ArrowRight, CheckCircle2, AlertTriangle, FileText, Copy, ShieldCheck, BadgeCheck, TrendingUp, ListChecks } from 'lucide-react';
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
  const [caOnly, setCaOnly] = React.useState(false);
  const { data, isLoading } = useQuery({
    queryKey: ['services', searchQuery, difficultyFilter, methodFilter, requiresDocsFilter, caOnly],
    queryFn: () => {
      let url = `/api/services?q=${encodeURIComponent(searchQuery)}`;
      if (methodFilter && methodFilter !== 'All') url += `&method=${methodFilter}`;
      if (requiresDocsFilter) url += `&noDocs=true`;
      return api<{ items: Service[] }>(url);
    },
  });
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => api<{ total: number, verified: number, compliantCount: number }>('/api/stats'),
  });
  const services = data?.items ?? [];
  const filteredServices = services.filter(s => {
    const diffMatch = !difficultyFilter || difficultyFilter === "All" || s.difficulty === difficultyFilter;
    const caMatch = !caOnly || (s.compliance && s.compliance.includes('CA')) || s.compliance === 'CCPA';
    return diffMatch && caMatch;
  });
  const copyOneLiner = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    toast.success("Instructions copied!");
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-16 pb-12 md:pt-20 md:pb-16 bg-muted/20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="flex flex-col items-center space-y-4">
            <Badge variant="secondary" className="px-4 py-1 text-xs gap-2">
              <TrendingUp className="h-3 w-3" /> Over 300+ Verified Services Indexed
            </Badge>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-display font-bold tracking-tight">
              Reclaim your <span className="text-gradient">digital footprint</span>
            </motion.h1>
          </div>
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
            <div className="flex flex-wrap items-center justify-center gap-6 p-4 bg-background rounded-2xl border shadow-sm">
              <div className="flex items-center gap-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Difficulty</Label>
                <Select value={difficultyFilter || "All"} onValueChange={(v) => setDifficultyFilter(v === "All" ? null : v)}>
                  <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">Any</SelectItem>
                    {Object.values(ServiceDifficulty).map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-4 border-l pl-4">
                <div className="flex items-center space-x-2">
                  <Switch id="ca-only" checked={caOnly} onCheckedChange={setCaOnly} />
                  <Label htmlFor="ca-only" className="text-xs font-medium">CA Compliant Only</Label>
                </div>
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
                      {service.compliance && (
                        <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] py-0 h-5">
                          {service.compliance.includes('CA') ? 'CA' : 'GDPR'}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center gap-2">
                    {service.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-1 italic">{service.one_liner}</p>
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1">
                      <ListChecks className="h-3 w-3" /> Quick Steps
                    </div>
                    <ul className="text-xs space-y-0.5">
                      {service.steps.slice(0, 2).map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-primary font-bold">{s.step}.</span>
                          <span className="truncate">{s.description}</span>
                        </li>
                      ))}
                      {service.steps.length > 2 && <li className="text-muted-foreground italic">+ {service.steps.length - 2} more steps</li>}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t pt-3 flex justify-between items-center text-xs">
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] gap-1" onClick={(e) => copyOneLiner(e, service.one_liner)}>
                    <Copy className="h-3 w-3" /> Copy Guide
                  </Button>
                  <div className="flex items-center gap-1 font-bold text-primary">View Details <ArrowRight className="h-3 w-3" /></div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}