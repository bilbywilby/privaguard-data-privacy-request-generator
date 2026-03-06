import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, CheckCircle2, Building2 } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { Service } from '@shared/types';
import { api } from '@/lib/api-client';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useGeneratorStore } from '@/store/generator-store';
import { useAppStore } from '@/store/app-store';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
export function CompanySelection() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const selectedServices = useGeneratorStore(useShallow(s => s.selectedServices));
  const toggleService = useGeneratorStore(s => s.toggleService);
  const userTier = useAppStore(s => s.userTier);

  const handleBulkSelect = (items: Service[]) => {
    if (userTier !== 'PREMIUM') {
      toast.error("Bulk selection is a Premium feature", {
        description: "Upgrade to process 300+ services instantly.",
        action: {
          label: "Upgrade",
          onClick: () => navigate('/premium')
        }
      });
      return;
    }
    items.forEach(item => {
      if (!selectedServices.find(s => s.id === item.id)) toggleService(item);
    });
    toast.success(`Selected ${items.length} services`);
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ['services-generator'],
    queryFn: () => api<{ items: Service[] }>('/api/services'),
  });
  const services = data?.items ?? [];
  const filtered = services.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );
  if (error) return <div className="text-destructive p-4">Error loading data.</div>;
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for companies requiring email deletion..."
            className="pl-10 h-11"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button 
          variant="outline" 
          className="h-11 px-6 whitespace-nowrap gap-2"
          onClick={() => handleBulkSelect(filtered)}
          disabled={filtered.length === 0}
        >
          Select All Filtered ({filtered.length})
        </Button>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((service) => {
            const isSelected = selectedServices.some((s) => s.id === service.id);
            return (
              <Card
                key={service.id}
                className={cn(
                  "cursor-pointer transition-all hover:border-primary/50 relative overflow-hidden",
                  isSelected ? "border-primary ring-1 ring-primary bg-primary/5 shadow-md" : ""
                )}
                onClick={() => toggleService(service)}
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
                      {service.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-2 text-xs">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}