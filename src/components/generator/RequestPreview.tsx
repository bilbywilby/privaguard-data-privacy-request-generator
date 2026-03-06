import React from 'react';
import { Copy, Mail, AlertCircle } from 'lucide-react';
import { useGeneratorStore } from '@/store/generator-store';
import { generateEmail, getMailtoLink } from '@/lib/templates';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
export function RequestPreview() {
  const selectedServices = useGeneratorStore((s) => s.selectedServices);
  const userDetails = useGeneratorStore((s) => s.userDetails);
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
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Generated Requests</h2>
        <p className="text-muted-foreground text-sm">
          Below are your personalized legal requests. Send them one by one to each company.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {selectedServices.map((service) => {
          const emailData = generateEmail(service, userDetails);
          const recipientEmail = service.email || "";
          return (
            <Card key={service.id} className="border-2">
              <CardHeader className="bg-muted/30 border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Recipient: {recipientEmail || "Manual submission required"}
                    </p>
                  </div>
                  <Button
                    variant="default"
                    size="sm"
                    className="gap-2"
                    disabled={!recipientEmail}
                    onClick={() => window.open(getMailtoLink(recipientEmail, emailData.subject, emailData.body))}
                  >
                    <Mail className="h-4 w-4" />
                    Open in Mail App
                  </Button>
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
                    <div className="bg-muted p-3 rounded text-sm font-medium">
                      {emailData.subject}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Body</span>
                      <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" onClick={() => handleCopy(emailData.body, "Email Body")}>
                        <Copy className="h-3 w-3 mr-1" /> Copy
                      </Button>
                    </div>
                    <ScrollArea className="h-64 rounded border bg-muted/50 p-4">
                      <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed">
                        {emailData.body}
                      </pre>
                    </ScrollArea>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/10 text-[10px] text-muted-foreground italic">
                Legal Disclaimer: This text is provided for informational purposes. Consult legal counsel for specific advice.
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}