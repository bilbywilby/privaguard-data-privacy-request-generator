import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ChevronLeft, CheckCircle2, AlertTriangle, ExternalLink, Mail, ArrowRight, ThumbsUp, ThumbsDown, Edit3, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Service, ServiceDifficulty, DeletionMethod } from '@shared/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
const correctionSchema = z.object({
  proposedDescription: z.string().min(10, "Description must be at least 10 chars"),
  proposedDifficulty: z.nativeEnum(ServiceDifficulty),
  source: z.string().min(5, "Please cite a source (e.g. help article URL)"),
});
export function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data: service, isLoading, error } = useQuery({
    queryKey: ['service', id],
    queryFn: () => api<Service>(`/api/services/${id}`),
    enabled: !!id
  });
  const form = useForm<z.infer<typeof correctionSchema>>({
    resolver: zodResolver(correctionSchema),
    defaultValues: { proposedDescription: "", proposedDifficulty: ServiceDifficulty.MEDIUM, source: "" },
  });
  const voteMutation = useMutation({
    mutationFn: (type: 'up' | 'down') => api(`/api/services/${id}/vote`, {
      method: 'POST',
      body: JSON.stringify({ type })
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service', id] });
      toast.success("Thanks for verifying!");
    }
  });
  const crowdsourceMutation = useMutation({
    mutationFn: (values: z.infer<typeof correctionSchema>) => api(`/api/services/${id}/crowdsource`, {
      method: 'POST',
      body: JSON.stringify({ 
        changes: { description: values.proposedDescription, difficulty: values.proposedDifficulty },
        source: values.source
      })
    }),
    onSuccess: () => {
      toast.success("Contribution submitted! +50 Reputation pending review.");
      setIsDialogOpen(false);
      form.reset();
    }
  });
  if (isLoading) return <div className="p-20 text-center">Loading instructions...</div>;
  if (error || !service) return <div className="p-20 text-center text-destructive">Error loading service.</div>;
  const toggleStep = (step: number) => {
    setCompletedSteps(prev => prev.includes(step) ? prev.filter(s => s !== step) : [...prev, step]);
  };
  const getDifficultyColor = (diff: ServiceDifficulty) => {
    switch (diff) {
      case ServiceDifficulty.EASY: return "text-emerald-500 bg-emerald-500/10";
      case ServiceDifficulty.MEDIUM: return "text-amber-500 bg-amber-500/10";
      case ServiceDifficulty.HARD: return "text-rose-500 bg-rose-500/10";
      default: return "text-slate-500 bg-slate-500/10";
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Button
          variant="ghost"
          className="mb-8 -ml-2 gap-2 text-muted-foreground hover:text-foreground"
          onClick={() => navigate('/')}
        >
          <ChevronLeft className="h-4 w-4" /> Back to Directory
        </Button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <header>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="uppercase tracking-widest text-[10px]">{service.category}</Badge>
                {service.verified && <Badge className="bg-primary/10 text-primary border-primary/20">Verified</Badge>}
                {service.confidence && service.confidence > 0.8 && (
                   <Badge variant="outline" className="text-[10px] gap-1"><Shield className="h-3 w-3" /> {Math.round(service.confidence * 100)}% Confident</Badge>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">{service.name}</h1>
              <p className="text-lg text-muted-foreground mb-6">{service.domain}</p>
              <div className="flex items-center gap-4">
                <div className={cn("px-4 py-2 rounded-full font-bold text-sm", getDifficultyColor(service.difficulty))}>
                  Difficulty: {service.difficulty}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  Method: {service.deletionMethod}
                </div>
              </div>
            </header>
            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">Step-by-Step Instructions</h2>
              <div className="space-y-4">
                {service.steps.map((step) => {
                  const isDone = completedSteps.includes(step.step);
                  return (
                    <div
                      key={step.step}
                      onClick={() => toggleStep(step.step)}
                      className={cn(
                        "flex gap-4 p-4 rounded-xl border cursor-pointer transition-all group",
                        isDone ? "bg-primary/5 border-primary/30" : "bg-card hover:bg-accent/5"
                      )}
                    >
                      <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center font-bold shrink-0 transition-colors",
                        isDone ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                      )}>
                        {isDone ? <CheckCircle2 className="h-5 w-5" /> : step.step}
                      </div>
                      <p className={cn("text-body pt-1 transition-all", isDone && "text-muted-foreground line-through opacity-60")}>
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Trust & Verification</CardTitle>
                <CardDescription>Is this still accurate?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold">{service.verificationVotes}</div>
                  <div className="text-xs text-muted-foreground uppercase font-bold">Community Votes</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="gap-2 text-emerald-600" onClick={() => voteMutation.mutate('up')}>
                    <ThumbsUp className="h-4 w-4" /> Yes
                  </Button>
                  <Button variant="outline" className="gap-2 text-rose-600" onClick={() => voteMutation.mutate('down')}>
                    <ThumbsDown className="h-4 w-4" /> No
                  </Button>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="w-full text-xs text-muted-foreground gap-2">
                      <Edit3 className="h-3 w-3" /> Crowdsource Correction
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Suggest Improvement</DialogTitle>
                      <DialogDescription>Your contribution helps 12k+ users. Citations are required.</DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit((v) => crowdsourceMutation.mutate(v))} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="proposedDescription"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Updated Guidance</FormLabel>
                              <FormControl><Textarea placeholder="Explain the new deletion flow..." {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="proposedDifficulty"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Adjust Difficulty</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                <SelectContent>
                                  {Object.values(ServiceDifficulty).map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="source"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Source URL / Evidence</FormLabel>
                              <FormControl><Input placeholder="https://help.service.com/..." {...field} /></FormControl>
                              <FormDescription>Where did you find this info?</FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full" disabled={crowdsourceMutation.isPending}>
                          {crowdsourceMutation.isPending ? "Submitting..." : "Submit Contribution"}
                        </Button>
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