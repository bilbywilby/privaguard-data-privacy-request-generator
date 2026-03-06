import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ChevronLeft, CheckCircle2, AlertTriangle, ExternalLink, Mail, ArrowRight, ThumbsUp, ThumbsDown, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from '@/components/layout/Navbar';
import { api } from '@/lib/api-client';
import { Service, ServiceDifficulty, DeletionMethod } from '@shared/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
const correctionSchema = z.object({
  proposedChanges: z.string().min(10, "Please provide more detail about the correction"),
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
    defaultValues: { proposedChanges: "" },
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
  const correctMutation = useMutation({
    mutationFn: (values: z.infer<typeof correctionSchema>) => api(`/api/services/${id}/correct`, {
      method: 'POST',
      body: JSON.stringify({ changes: { description: values.proposedChanges } })
    }),
    onSuccess: () => {
      toast.success("Correction submitted for review");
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
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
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
                {service.verified && (
                  <Badge className="bg-primary/10 text-primary border-primary/20">Verified</Badge>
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
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Step-by-Step Instructions
              </h2>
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
            {service.deletionMethod === DeletionMethod.EMAIL && (
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Mail className="h-5 w-5" /> Formal Request Required
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">
                    {service.name} requires a formal email request to their privacy office. Use our generator to create a legally compliant notice.
                  </p>
                  <Button className="w-full gap-2" onClick={() => navigate('/generator')}>
                    Generate Deletion Email <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Verification</CardTitle>
                <CardDescription>Is this still accurate?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold">{service.verificationVotes}</div>
                  <div className="text-xs text-muted-foreground uppercase font-bold">Total Votes</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="gap-2 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                    onClick={() => voteMutation.mutate('up')}
                  >
                    <ThumbsUp className="h-4 w-4" /> Yes
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                    onClick={() => voteMutation.mutate('down')}
                  >
                    <ThumbsDown className="h-4 w-4" /> No
                  </Button>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="w-full text-xs text-muted-foreground gap-2">
                      <Edit3 className="h-3 w-3" /> Report an error
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Submit Correction</DialogTitle>
                      <DialogDescription>
                        Notice a mistake in the steps or difficulty for {service.name}? Let us know.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit((v) => correctMutation.mutate(v))} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="proposedChanges"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Details of Correction</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Step 2 is outdated, the button is now labeled 'Security Settings'..." 
                                  className="min-h-[120px]"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full" disabled={correctMutation.isPending}>
                          {correctMutation.isPending ? "Submitting..." : "Submit Correction"}
                        </Button>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
            <Card className="bg-muted/50 border-none shadow-none">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-600">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase">Before you delete</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Deleting your account is permanent. Ensure you have downloaded any personal data or photos you wish to keep before proceeding.
                </p>
                <Button variant="link" className="p-0 h-auto text-xs" asChild>
                  <a href={service.privacyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                    Official Privacy Policy <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}