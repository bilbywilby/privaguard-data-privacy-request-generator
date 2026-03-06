import React from 'react';
import { Check, ShieldCheck, Zap, Download, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Navbar } from '@/components/layout/Navbar';
import { useAppStore } from '@/store/app-store';
import { UserTier } from '@shared/types';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
export function PremiumPage() {
  const navigate = useNavigate();
  const upgradeToPremium = useAppStore(s => s.upgradeToPremium);
  const userTier = useAppStore(s => s.userTier);
  const handleUpgrade = () => {
    toast.info("Redirecting to secure payment...");
    setTimeout(() => {
      upgradeToPremium();
      toast.success("Welcome to Premium! Your account has been upgraded.");
      navigate('/generator');
    }, 1200);
  };
  const features = [
    { icon: Zap, title: "Bulk Selection", desc: "Select and process 100+ services with one click." },
    { icon: ShieldCheck, title: "Unlimited Requests", desc: "No monthly limits on deactivation requests." },
    { icon: Download, title: "CSV Data Export", desc: "Export your entire privacy footprint to a spreadsheet." },
    { icon: MessageSquare, title: "Priority Support", desc: "Direct access to our privacy concierge team." },
  ];
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight">
            Protect your data <span className="text-gradient">without limits</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Upgrade to Delete-Finder Premium for automated bulk processing and advanced privacy tools.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          <Card className="relative flex flex-col border-2 transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle>Free</CardTitle>
              <CardDescription>Perfect for individual cleanup</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <FeatureItem text="Up to 5 requests / mo" />
              <FeatureItem text="Verified Directory access" />
              <FeatureItem text="Basic Tracker" />
              <FeatureItem text="Manual deactivation" />
              <FeatureItem text="Bulk Selection" inactive />
              <FeatureItem text="CSV Export" inactive />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" disabled={userTier === UserTier.FREE}>
                {userTier === UserTier.FREE ? 'Current Plan' : 'Free Tier'}
              </Button>
            </CardFooter>
          </Card>
          <Card className="relative flex flex-col border-2 border-primary shadow-xl ring-1 ring-primary/20">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10 shadow-sm">
              Recommended
            </div>
            <CardHeader>
              <CardTitle>Premium</CardTitle>
              <CardDescription>For complete digital de-cluttering</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <FeatureItem text="Unlimited requests" />
              <FeatureItem text="Bulk Selection enabled" />
              <FeatureItem text="CSV Data Export" />
              <FeatureItem text="Priority Concierge Support" />
              <FeatureItem text="Advanced Tracker History" />
              <FeatureItem text="Automatic Follow-ups" />
            </CardContent>
            <CardFooter>
              <Button className="w-full btn-gradient border-none" onClick={handleUpgrade} disabled={userTier === UserTier.PREMIUM}>
                {userTier === UserTier.PREMIUM ? 'Active Subscription' : 'Upgrade to Premium'}
              </Button>
            </CardFooter>
          </Card>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="space-y-3 p-6 rounded-2xl bg-muted/30 border transition-colors hover:bg-muted/50">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-bold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
function FeatureItem({ text, inactive = false }: { text: string; inactive?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-sm ${inactive ? 'text-muted-foreground/50 line-through' : ''}`}>
      <Check className={`h-4 w-4 shrink-0 ${inactive ? 'opacity-20' : 'text-primary'}`} />
      <span>{text}</span>
    </div>
  );
}