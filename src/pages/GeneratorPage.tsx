import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, Eraser } from 'lucide-react';
import { useGeneratorStore } from '@/store/generator-store';
import { Button } from '@/components/ui/button';
import { CompanySelection } from '@/components/generator/CompanySelection';
import { RequestDetails } from '@/components/generator/RequestDetails';
import { RequestPreview } from '@/components/generator/RequestPreview';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
export function GeneratorPage() {
  const step = useGeneratorStore((s) => s.step);
  const setStep = useGeneratorStore((s) => s.setStep);
  const selectedCompanies = useGeneratorStore((s) => s.selectedCompanies);
  const userDetails = useGeneratorStore((s) => s.userDetails);
  const reset = useGeneratorStore((s) => s.reset);
  const steps = [
    { title: "Select Companies", icon: "1" },
    { title: "Your Details", icon: "2" },
    { title: "Generate & Send", icon: "3" },
  ];
  const canGoNext = () => {
    if (step === 1) return selectedCompanies.length > 0;
    if (step === 2) return userDetails !== null && userDetails.fullName && userDetails.email;
    return false;
  };
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12 w-full">
        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((s, i) => {
              const isActive = step === i + 1;
              const isCompleted = step > i + 1;
              return (
                <React.Fragment key={i}>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300",
                      isActive ? "bg-primary text-primary-foreground scale-110 ring-4 ring-primary/20" : 
                      isCompleted ? "bg-primary/20 text-primary" : "bg-secondary text-secondary-foreground"
                    )}>
                      {isCompleted ? <Check className="h-5 w-5" /> : s.icon}
                    </div>
                    <span className={cn(
                      "text-xs font-medium",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}>{s.title}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={cn(
                      "flex-1 h-0.5 mx-4 transition-colors duration-500",
                      step > i + 1 ? "bg-primary" : "bg-secondary"
                    )} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
        {/* Step Content */}
        <div className="min-h-[50vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && <CompanySelection />}
              {step === 2 && <RequestDetails />}
              {step === 3 && <RequestPreview />}
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Footer Navigation */}
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="gap-2">
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={reset} className="text-muted-foreground hover:text-destructive gap-2">
              <Eraser className="h-4 w-4" /> Reset All
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-muted-foreground">
                {step === 1 ? `${selectedCompanies.length} companies selected` : 
                 step === 2 ? "Identity verification" : "Ready to send"}
              </p>
            </div>
            {step < 3 && (
              <Button 
                onClick={() => setStep(step + 1)} 
                disabled={!canGoNext()}
                className="gap-2 px-8"
              >
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </main>
      <Toaster richColors />
    </div>
  );
}