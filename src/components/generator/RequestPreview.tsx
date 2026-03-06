import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Mail, AlertCircle, AlertTriangle, ShieldCheck, Download, Zap } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { useGeneratorStore } from '@/store/generator-store';
import { useTrackerStore, useTrackedRequests } from '@/store/tracker-store';
import { useAppStore } from '@/store/app-store';
import { generateEmail, getMailtoLink } from '@/lib/templates';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
export function RequestPreview() {
  const navigate = useNavigate();
  const selectedServices = useGeneratorStore(useShallow(s => s.selectedServices));
  const userDetails = useGeneratorStore(useShallow(s => s.userDetails));
  const addRequest = useTrackerStore(s => s.addRequest);
  const userTier = useAppStore(s => s.userTier);
  const monthlyUsage = useAppStore(s => s.monthlyUsage);
  const incrementUsage = useAppStore(s => s.incrementUsage);
  const trackedRequests = useTrackedRequests();
  if (!userDetails || selectedServices.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <div className="flex justify-center">
          <AlertCircle className="h-12 w-12 text-destructive" />
        </div>
        <h3 className="text-lg font-semibold">Missing Information</h3>
        <p className="text-muted-foreground">Please complete previous steps to generate requests.</p>
      </div>
    );
  }
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`Copied ${label} to clipboard`);
  };
  const handleTrackRequest = (serviceId: string, serviceName: string) => {
    addRequest({
      serviceIds: [serviceId],
      serviceNames: [serviceName],
      type: userDetails.requestType,
      notes: 'Generated via Delete-Finder',
    });
    incrementUsage();
    toast.success(`Tracking started for ${serviceName}`);
    navigate('/track');
  };
  const handleExportCSV = () => {
    if (userTier !== 'PREMIUM') {
      toast.error("Export is a Premium feature");
      navigate('/premium');
      return;
    }
    const headers = ["Service", "Email", "One Liner", "URL"];
    const rows = selectedServices.map(s => [s.name, s.email || "N/A", s.one_liner, s.privacyUrl]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `privacy_cleanup_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };
  const isUsageLimited = userTier === 'FREE' && monthlyUsage >= 5;
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Generated Requests</h2>
        <div className="flex items-center justify-center gap-4">
          <p className="text-muted-foreground text-sm">
            Personalized legal notices generated using GDPR Article 17 and CCPA.
          </p>
          {userTier === 'PREMIUM' && (
            <Button variant="outline" size="sm" className="gap-2" onClick={handleExportCSV}>
              <Download className="h-4 w-4" /> Export CSV
            </Button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {isUsageLimited && (
          <Card className="bg-primary/5 border-primary/20 p-8 text-center space-y-4">
            <Zap className="h-12 w-12 text-primary mx-auto animate-pulse" />
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Monthly Usage Limit Reached</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Free users are limited to 5 privacy requests per month. Upgrade to Premium for unlimited deactivations and bulk features.
              </p>
            </div>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => navigate('/track')}>View Tracker</Button>
              <Button className="btn-gradient border-none" onClick={() => navigate('/premium')}>Upgrade to Premium</Button>
            </div>
          </Card>
        )}
        <div className={cn("grid grid-cols-1 gap-6", isUsageLimited ? "opacity-30 pointer-events-none grayscale" : "")}>
          {selectedServices.map((service) => {
            const emailData = generateEmail(service, userDetails);
            const recipientEmail = service.email;
            const isTracked = trackedRequests.some(r => r.serviceIds.includes(service.id));
            return (
              <Card key={service.id} className="border-2 shadow-sm">
                <CardHeader className="bg-muted/30 border-b">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <CardTitle className="text-xl">{service.name}</CardTitle>
                      {recipientEmail ? (
                        <p className="text-sm text-muted-foreground mt-1">Recipient: {recipientEmail}</p>
                      ) : (
                        <div className="flex items-center gap-2 text-amber-600 font-medium text-xs mt-1">
                          <AlertTriangle className="h-3 w-3" /> Manual Submission Required
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        disabled={isTracked}
                        onClick={() => handleTrackRequest(service.id, service.name)}
                      >
                        <ShieldCheck className="h-4 w-4" />
                        {isTracked ? 'Being Tracked' : 'Mark Sent & Track'}
                      </Button>
                      <Button
                        variant="default"
                        size="sm"
                        className="gap-2"
                        disabled={!recipientEmail}
                        onClick={() => {
                          if (recipientEmail) window.open(getMailtoLink(recipientEmail, emailData.subject, emailData.body));
                        }}
                      >
                        <Mail className="h-4 w-4" />
                        Open in Mail
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Subject</span>
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" onClick={() => handleCopy(emailData.subject, "Subject")}>
                          <Copy className="h-3 w-3 mr-1" /> Copy
                        </Button>
                      </div>
                      <div className="bg-muted p-3 rounded text-sm font-medium border">
                        {emailData.subject}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Request Body</span>
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" onClick={() => handleCopy(emailData.body, "Email Body")}>
                          <Copy className="h-3 w-3 mr-1" /> Copy
                        </Button>
                      </div>
                      <ScrollArea className="h-80 rounded border bg-muted/50 p-4">
                        <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed">
                          {emailData.body}
                        </pre>
                      </ScrollArea>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/10 text-[10px] text-muted-foreground italic border-t py-2">
                  This notice includes citations for GDPR Art. 17 and CCPA 1798.105. Verification may take up to 45 days.
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}