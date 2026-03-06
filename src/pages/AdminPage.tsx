import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, X, Activity, ExternalLink, Download, SearchCode, Database, Globe } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Correction, Service } from '@shared/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
export function AdminPage() {
  const queryClient = useQueryClient();
  const { data: corrections, isLoading: correctionsLoading } = useQuery({
    queryKey: ['admin-corrections'],
    queryFn: () => api<Correction[]>('/api/admin/corrections'),
  });
  const { data: servicesData } = useQuery({
    queryKey: ['services-lookup'],
    queryFn: () => api<{ items: Service[] }>('/api/services'),
  });
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => api<{ total: number, reachable: number, compliantCount: number }>('/api/stats'),
  });
  const resolveMutation = useMutation({
    mutationFn: ({ id, status }: { id: string, status: 'APPROVED' | 'REJECTED' }) =>
      api(`/api/admin/corrections/${id}/resolve`, {
        method: 'POST',
        body: JSON.stringify({ status })
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-corrections'] });
      toast.success("Moderation action applied");
    }
  });
  const seedMutation = useMutation({
    mutationFn: () => api('/api/admin/seed', { method: 'POST' }),
    onSuccess: () => {
      toast.success("Database re-seeded with latest entries");
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['services-lookup'] });
    }
  });
  const validatorMutation = useMutation({
    mutationFn: () => api('/api/admin/validate-all', { method: 'POST' }),
    onSuccess: () => {
      toast.success("Bulk URL validation finished");
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    }
  });
  const scannerMutation = useMutation({
    mutationFn: () => api<{ updatesFound: number }>('/api/admin/scan-policies', { method: 'POST' }),
    onSuccess: (data) => {
      toast.success(`Scanner finished: ${data.updatesFound} services updated with 2025 policies.`);
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['services-lookup'] });
    }
  });
  const getServiceName = (id: string) => {
    const service = servicesData?.items?.find(s => s.id === id);
    return service ? service.name : id;
  };
  const healthPercent = stats ? Math.round((stats.reachable / stats.total) * 100) : 0;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold font-display">Moderation Console</h1>
            <p className="text-muted-foreground">Review community contributions and system health.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => seedMutation.mutate()} disabled={seedMutation.isPending} variant="outline" className="gap-2">
              <Database className="h-4 w-4" /> Re-Seed DB
            </Button>
            <Button onClick={() => validatorMutation.mutate()} disabled={validatorMutation.isPending} variant="outline" className="gap-2">
              <Globe className="h-4 w-4" /> Validate URLs
            </Button>
            <Button onClick={() => scannerMutation.mutate()} disabled={scannerMutation.isPending} variant="default" className="gap-2">
              <SearchCode className="h-4 w-4" /> Policy Scanner
            </Button>
          </div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>URL Accessibility</CardDescription>
              <CardTitle className="text-4xl">{healthPercent}%</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${healthPercent}%` }} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Indexed Services</CardDescription>
              <CardTitle className="text-4xl">{stats?.total ?? 0}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Corrections</CardDescription>
              <CardTitle className="text-4xl">{corrections?.length ?? 0}</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Directory Audit Log</CardTitle>
            <CardDescription>Pending crowdsourced updates and corrections.</CardDescription>
          </CardHeader>
          <CardContent>
            {correctionsLoading ? <div className="py-10 text-center text-muted-foreground">Loading...</div> : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Changes</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {corrections?.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{getServiceName(c.serviceId)}</TableCell>
                      <TableCell className="text-xs max-w-xs truncate">
                        {JSON.stringify(c.proposedChanges)}
                      </TableCell>
                      <TableCell>
                        {c.confidenceSource?.startsWith('http') ? (
                          <a href={c.confidenceSource} target="_blank" rel="noopener noreferrer" className="text-primary flex items-center gap-1">
                            Link <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : 'Community User'}
                      </TableCell>
                      <TableCell className="text-right flex justify-end gap-2">
                        <Button size="sm" variant="outline" className="text-emerald-600" onClick={() => resolveMutation.mutate({ id: c.id, status: 'APPROVED' })}>
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="text-rose-600" onClick={() => resolveMutation.mutate({ id: c.id, status: 'REJECTED' })}>
                          <X className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}