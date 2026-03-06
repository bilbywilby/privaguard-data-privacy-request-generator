import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ChevronLeft, ExternalLink, ThumbsUp, ThumbsDown, Edit3, Shield, Clock, ShieldAlert, FileWarning, BadgeCheck, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Service, ServiceDifficulty } from '@shared/types';
import { toast } from 'sonner';
const correctionSchema = z.object({
  proposedDescription: z.string().min(10, "Description must be at least 10 chars"),
  proposedDifficulty: z.nativeEnum(ServiceDifficulty),
  wait_days: z.coerce.number().min(0),
  source: z.string().min(5, "Please cite a source"),
});
type CorrectionFormValues = z.infer<typeof correctionSchema>;
export function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data: service, isLoading, error } = useQuery({
    queryKey: ['service', id],
    queryFn: () => api<Service>(`/api/services/${id}`),
    enabled: !!id
  });
  const form = useForm<CorrectionFormValues>({
    resolver: zodResolver(correctionSchema),
    defaultValues: { 
      proposedDescription: "", 
      proposedDifficulty: ServiceDifficulty.MEDIUM, 
      wait_days: 30, 
      source: "" 
    },
  });
  const voteMutation = useMutation({
    mutationFn: (type: 'up' | 'down') => api(`/api/services/${id}/vote`, { method: 'POST', body: JSON.stringify({ type }) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service', id] });
      toast.success("Thanks for verifying!");
    }
  });
  const crowdsourceMutation = useMutation({
    mutationFn: (values: CorrectionFormValues) => api(`/api/services/${id}/crowdsource`, {
      method: 'POST',
      body: JSON.stringify({ changes: { description: values.proposedDescription, difficulty: values.proposedDifficulty, wait_days: values.wait_days }, source: values.source })
    }),
    onSuccess: () => {
      toast.success("Contribution submitted!");
      setIsDialogOpen(false);
      form.reset();
    }
  });
  if (isLoading) return <div className="p-20 text-center">Loading...</div>;
  if (error || !service) return <div className="p-20 text-center text-destructive">Error loading service.</div>;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Button variant="ghost" className="mb-8 -ml-2 gap-2" onClick={() => navigate('/')}>
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <header>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">{service.category}</Badge>
                {service.verified && <Badge className="bg-primary/10 text-primary">Verified</Badge>}
                {service.compliance && (
                  <Badge variant="outline" className="border-primary/50 text-primary bg-primary/5">
                    <BadgeCheck className="h-3 w-3 mr-1" /> {service.compliance}
                  </Badge>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">{service.name}</h1>
              {service.policy_note && (
                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl border mb-6">
                  <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-bold block mb-1">2025/26 Policy Update:</span>
                    {service.policy_note}
                  </div>
                </div>
              )}
              <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl mb-8">
                <h3 className="text-sm font-bold uppercase text-primary mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4" /> Quick Action Summary
                </h3>
                <p className="text-xl font-medium">{service.one_liner}</p>
                <Button className="mt-4 gap-2" onClick={() => window.open(service.privacyUrl, '_blank')}>
                  Open Deletion Page <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </header>
            <section className="space-y-6">
              <h2 className="text-2xl font-bold">Step-by-Step Instructions</h2>
              <div className="space-y-4">
                {service.steps.map((step) => (
                  <div key={step.step} className="flex gap-4 p-4 rounded-xl border bg-card shadow-sm">
                    <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">{step.step}</div>
                    <p className="pt-1">{step.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <aside className="space-y-6">
            <Card>
              <CardHeader><CardTitle className="text-lg">Compliance & Specs</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> Wait Time</div>
                  <div className="font-bold">{service.wait_days} Days</div>
                </div>
                {service.inactive_threshold && (
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> Auto-Purge</div>
                    <div className="font-bold">{service.inactive_threshold} Days</div>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><ShieldAlert className="h-4 w-4" /> Verification</div>
                  <div className="font-bold">{service.verification_required ? "Required" : "Not Required"}</div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><FileWarning className="h-4 w-4" /> Documents</div>
                  <div className="font-bold">{service.requires_documents ? "Required" : "Not Required"}</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-lg">Community Verification</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">{service.verificationVotes}</span>
                  <span className="text-xs uppercase font-bold text-muted-foreground">Reputation Score</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="text-emerald-600" onClick={() => voteMutation.mutate('up')}><ThumbsUp className="h-4 w-4" /></Button>
                  <Button variant="outline" className="text-rose-600" onClick={() => voteMutation.mutate('down')}><ThumbsDown className="h-4 w-4" /></Button>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild><Button variant="ghost" className="w-full text-xs"><Edit3 className="h-3 w-3 mr-2" /> Suggest Improvement</Button></DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Improve Directory</DialogTitle></DialogHeader>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit((v) => crowdsourceMutation.mutate(v))} className="space-y-4">
                        <FormField control={form.control} name="proposedDescription" render={({ field }) => (
                          <FormItem><FormLabel>Updated Guidance</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={form.control} name="wait_days" render={({ field }) => (
                          <FormItem><FormLabel>Wait Time (Days)</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={form.control} name="source" render={({ field }) => (
                          <FormItem><FormLabel>Source URL</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={crowdsourceMutation.isPending}>Submit</Button>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}