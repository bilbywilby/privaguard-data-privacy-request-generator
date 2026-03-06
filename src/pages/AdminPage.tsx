import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, X, ShieldAlert, Activity, ArrowRight, ExternalLink } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Correction, Service } from '@shared/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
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
    queryFn: () => api<{ total: number, reachable: number }>('/api/stats'),
  });
  const resolveMutation = useMutation({
    mutationFn: ({ id, status }: { id: string, status: 'APPROVED' | 'REJECTED' }) =>
      api(`/api/admin/corrections/${id}/resolve`, {
        method: 'POST',
        body: JSON.stringify({ status })
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-corrections'] });
      queryKey: ['services-lookup'] && queryClient.invalidateQueries({ queryKey: ['services-lookup'] });
      queryKey: ['services'] && queryClient.invalidateQueries({ queryKey: ['services'] });
      toast.success("Moderation action applied");
    }
  });
  const validateMutation = useMutation({
    mutationFn: () => api('/api/validate-urls', {
      method: 'POST',
      body: JSON.stringify({ ids: [] })
    }),
    onSuccess: () => {
      toast.success("URL validation job started");
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    }
  });
  const getServiceName = (id: string) => {
    const service = servicesData?.items?.find(s => s.id === id);
    return service ? service.name : id;
  };
  const renderChanges = (changes: any) => {
    return (
      <div className="space-y-1">
        {Object.entries(changes).map(([key, value]) => (
          <div key={key} className="text-[10px] flex gap-1">
            <span className="font-bold text-muted-foreground uppercase">{key}:</span>
            <span className="line-clamp-1 italic">{JSON.stringify(value)}</span>
          </div>
        ))}
      </div>
    );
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
          <Button onClick={() => validateMutation.mutate()} disabled={validateMutation.isPending} variant="outline" className="gap-2">
            <Activity className="h-4 w-4" /> Run Health Check
          </Button>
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
              <CardDescription>Pending Review</CardDescription>
              <CardTitle className="text-4xl">{corrections?.length ?? 0}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">Requires manual audit</CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>System Status</CardDescription>
              <CardTitle className="text-4xl flex items-center gap-2">Healthy <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" /></CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">All Durable Objects online</CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Community Contributions</CardTitle>
            <CardDescription>Pending corrections to the service directory.</CardDescription>
          </CardHeader>
          <CardContent>
            {correctionsLoading ? <div className="py-10 text-center text-muted-foreground">Loading submissions...</div> : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Proposed Changes</TableHead>
                    <TableHead>Source Citation</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {corrections?.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">
                        <div className="font-bold">{getServiceName(c.serviceId)}</div>
                        <div className="text-[10px] text-muted-foreground">{c.serviceId}</div>
                      </TableCell>
                      <TableCell className="max-w-md">
                        {renderChanges(c.proposedChanges)}
                      </TableCell>
                      <TableCell>
                        {c.confidenceSource?.startsWith('http') ? (
                          <a href={c.confidenceSource} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline text-xs">
                            View <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : <span className="text-xs text-muted-foreground">{c.confidenceSource || 'N/A'}</span>}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-emerald-600 hover:bg-emerald-50"
                            onClick={() => resolveMutation.mutate({ id: c.id, status: 'APPROVED' })}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-rose-600 hover:bg-rose-50"
                            onClick={() => resolveMutation.mutate({ id: c.id, status: 'REJECTED' })}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {corrections?.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">No pending corrections found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}