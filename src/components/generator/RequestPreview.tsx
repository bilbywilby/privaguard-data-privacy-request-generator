import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Mail, AlertCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { useGeneratorStore } from '@/store/generator-store';
import { useTrackerStore, useTrackedRequests } from '@/store/tracker-store';
import { generateEmail, getMailtoLink } from '@/lib/templates';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
export function RequestPreview() {
  const navigate = useNavigate();
  const selectedServices = useGeneratorStore(useShallow(s => s.selectedServices));
  const userDetails = useGeneratorStore(useShallow(s => s.userDetails));
  const addRequest = useTrackerStore(s => s.addRequest);
  const trackedRequests = useTrackedRequests();
  if (!userDetails || selectedServices.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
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
    toast.success(`Tracking started for ${serviceName}`);
    navigate('/track');
  };
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Generated Requests</h2>
        <p className="text-muted-foreground text-sm">
          Personalized legal notices generated using GDPR Article 17 and CCPA.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6">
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
  );
}