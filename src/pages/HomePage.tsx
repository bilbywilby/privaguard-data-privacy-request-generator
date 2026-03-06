import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Database, ArrowRight, AlertCircle, CheckCircle2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Service, ServiceDifficulty, CompanyCategory } from '@shared/types';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
export function HomePage() {
  const navigate = useNavigate();
  const searchQuery = useAppStore(s => s.searchQuery);
  const setSearchQuery = useAppStore(s => s.setSearchQuery);
  const difficultyFilter = useAppStore(s => s.difficultyFilter);
  const setDifficultyFilter = useAppStore(s => s.setDifficultyFilter);
  const { data, isLoading } = useQuery({
    queryKey: ['services', searchQuery, difficultyFilter],
    queryFn: () => {
      let url = `/api/services?q=${encodeURIComponent(searchQuery)}`;
      return api<{ items: Service[] }>(url);
    },
  });
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => api<{ total: number, verified: number, accuracy: number }>('/api/stats'),
  });
  const services = data?.items ?? [];
  const filteredServices = services.filter(s => 
    !difficultyFilter || difficultyFilter === "All" || s.difficulty === difficultyFilter
  );
  const getDifficultyColor = (diff: ServiceDifficulty) => {
    switch (diff) {
      case ServiceDifficulty.EASY: return "bg-emerald-500/10 text-emerald-600 border-emerald-200";
      case ServiceDifficulty.MEDIUM: return "bg-amber-500/10 text-amber-600 border-amber-200";
      case ServiceDifficulty.HARD: return "bg-rose-500/10 text-rose-600 border-rose-200";
      default: return "bg-slate-500/10 text-slate-600 border-slate-200";
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-20">
        <div className="absolute inset-0 bg-gradient-rainbow opacity-[0.03] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
            >
              <ShieldCheck className="h-4 w-4" />
              100% Free Account Deletion Directory
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-bold tracking-tight"
            >
              Find how to <span className="text-gradient">delete anything</span>
            </motion.h1>
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  className="h-14 pl-12 pr-4 text-lg shadow-lg border-2 focus:border-primary transition-all"
                  placeholder="Search for Facebook, Amazon, Acxiom..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Filter className="h-4 w-4" /> Filter by:
                </div>
                <Select value={difficultyFilter || "All"} onValueChange={(v) => setDifficultyFilter(v === "All" ? null : v)}>
                  <SelectTrigger className="w-[180px] bg-background">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Difficulties</SelectItem>
                    {Object.values(ServiceDifficulty).map(d => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                <span>{stats?.total ?? '...'} Services Indexed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>{Math.round(stats?.accuracy ?? 0)}% Community Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Card
                key={service.id}
                className="group hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col"
                onClick={() => navigate(`/service/${service.id}`)}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className={cn("font-medium", getDifficultyColor(service.difficulty))}>
                      {service.difficulty}
                    </Badge>
                    {service.verified && (
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        Verified
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{service.name}</CardTitle>
                  <CardDescription className="text-xs font-mono">{service.domain}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {service.description}
                  </p>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t pt-3 flex justify-between items-center">
                  <span className="text-xs font-medium text-muted-foreground">
                    {service.deletionMethod}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-primary">
                    View Steps <ArrowRight className="h-3 w-3" />
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
        {!isLoading && filteredServices.length === 0 && (
          <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed">
            <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold">No services found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
            <Button variant="outline" className="mt-6" onClick={() => { setSearchQuery(''); setDifficultyFilter(null); }}>
              Reset Filters
            </Button>
          </div>
        )}
      </main>
      <footer className="py-12 border-t text-center text-muted-foreground text-sm">
        <p>© 2025 Delete-Finder. Verified account deletion instructions.</p>
      </footer>
    </div>
  );
}