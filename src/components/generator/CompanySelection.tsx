import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, CheckCircle2, Building2 } from 'lucide-react';
import { Company } from '@shared/types';
import { api } from '@/lib/api-client';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useGeneratorStore } from '@/store/generator-store';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
export function CompanySelection() {
  const [search, setSearch] = useState('');
  const selectedCompanies = useGeneratorStore((s) => s.selectedCompanies);
  const toggleCompany = useGeneratorStore((s) => s.toggleCompany);
  const { data, isLoading, error } = useQuery({
    queryKey: ['companies'],
    queryFn: () => api<{ items: Company[] }>('/api/companies'),
  });
  const companies = data?.items ?? [];
  const filtered = companies.filter((c) => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.category.toLowerCase().includes(search.toLowerCase())
  );
  if (error) return <div className="text-destructive p-4">Error loading companies. Please try again.</div>;
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search companies or categories..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((company) => {
            const isSelected = selectedCompanies.some((c) => c.id === company.id);
            return (
              <Card 
                key={company.id}
                className={cn(
                  "cursor-pointer transition-all hover:border-primary/50 relative overflow-hidden",
                  isSelected ? "border-primary ring-1 ring-primary bg-primary/5 shadow-md" : ""
                )}
                onClick={() => toggleCompany(company)}
              >
                {isSelected && (
                  <div className="absolute right-2 top-2">
                    <CheckCircle2 className="h-5 w-5 text-primary fill-background" />
                  </div>
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                      {company.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{company.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-2 text-xs">
                    {company.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
      {filtered.length === 0 && !isLoading && (
        <div className="text-center py-12 text-muted-foreground">
          No companies found matching "{search}"
        </div>
      )}
    </div>
  );
}