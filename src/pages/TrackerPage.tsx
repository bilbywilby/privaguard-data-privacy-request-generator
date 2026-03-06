import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow, parseISO, differenceInDays } from 'date-fns';
import { Search, History, CheckCircle, Clock, AlertCircle, Mail, Trash2, ExternalLink, ShieldCheck } from 'lucide-react';
import { useTrackerStore, useTrackedRequests } from '@/store/tracker-store';
import { useGeneratorStore } from '@/store/generator-store';
import { useAppStore } from '@/store/app-store';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { generateFollowUpEmail, getMailtoLink, FollowUpType } from '@/lib/templates';
import { toast } from 'sonner';
export function TrackerPage() {
  const navigate = useNavigate();
  const requests = useTrackedRequests();
  const updateStatus = useTrackerStore(s => s.updateStatus);
  const deleteRequest = useTrackerStore(s => s.deleteRequest);
  const clearRequests = useTrackerStore(s => s.clearRequests);
  const userDetails = useGeneratorStore(s => s.userDetails);
  const userTier = useAppStore(s => s.userTier);

  const getStatusBadge = (sentAt: string, status: string) => {
    const days = differenceInDays(new Date(), parseISO(sentAt));
    if (status === 'done') return <Badge className="bg-emerald-500">Completed</Badge>;
    if (status === 'responded') return <Badge className="bg-blue-500">Responded</Badge>;
    if (days > 30) return <Badge variant="destructive">Overdue (30d+)</Badge>;
    if (days > 14) return <Badge className="bg-amber-500 text-white">Pending (14d+)</Badge>;
    return <Badge variant="secondary">Sent</Badge>;
  };
  const handleFollowUp = (req: any, type: FollowUpType) => {
    if (!userDetails) {
      toast.error("Please set your details in the Generator first.");
      return;
    }
    const emailData = generateFollowUpEmail(req.serviceNames[0], userDetails, type);
    window.open(getMailtoLink('', emailData.subject, emailData.body));
    updateStatus(req.id, 'followed_up');
    toast.success("Follow-up email generated!");
  };

  const handleExport = () => {
    if (userTier !== 'PREMIUM') {
      toast.error("Premium required to export history");
      navigate('/premium');
      return;
    }
    const csvContent = requests.map(r => `${r.serviceNames.join('|')},${r.sentAt},${r.status}`).join('\n');
    const blob = new Blob([`Services,Date,Status\n${csvContent}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'privacy_history.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        <header className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-display flex items-center gap-3">
              <History className="h-8 w-8 text-primary" /> Request Tracker
            </h1>
            <p className="text-muted-foreground">Monitor and manage your active privacy requests.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {requests.length > 0 && (
              <>
                <Button variant="outline" size="sm" onClick={handleExport}>
                  Export CSV
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={clearRequests}>
                  Clear All
                </Button>
              </>
            )}
            <Button onClick={() => navigate('/generator')} className="gap-2">
              New Request <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </header>
        {requests.length === 0 ? (
          <Card className="border-dashed py-20">
            <CardContent className="flex flex-col items-center text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                <ShieldCheck className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">No tracked requests</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  When you use the Privacy Request Generator, mark your requests as sent to track them here.
                </p>
              </div>
              <Button onClick={() => navigate('/generator')}>Get Started</Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Sent Date</TableHead>
                  <TableHead>Elapsed</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="font-bold">
                      {req.serviceNames.join(', ')}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px]">{req.type}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(req.sentAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-sm">
                      {formatDistanceToNow(parseISO(req.sentAt))} ago
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(req.sentAt, req.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline" className="gap-2">
                              <Mail className="h-4 w-4" /> Follow-up
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Generate Follow-up</DialogTitle>
                              <DialogDescription>
                                Choose the severity of the follow-up email based on the response delay.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-3 pt-4">
                              <Button variant="outline" className="justify-start gap-3 h-auto py-3" onClick={() => handleFollowUp(req, 'STANDARD')}>
                                <Clock className="h-5 w-5 text-amber-500" />
                                <div className="text-left">
                                  <div className="font-bold">Standard Reminder</div>
                                  <div className="text-xs text-muted-foreground">Polite inquiry for requests 14+ days old.</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start gap-3 h-auto py-3" onClick={() => handleFollowUp(req, 'ESCALATE')}>
                                <AlertCircle className="h-5 w-5 text-orange-500" />
                                <div className="text-left">
                                  <div className="font-bold">Escalate (Legal Citation)</div>
                                  <div className="text-xs text-muted-foreground">Formal notice mentioning regulatory bodies.</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start gap-3 h-auto py-3" onClick={() => handleFollowUp(req, 'FINAL')}>
                                <ShieldCheck className="h-5 w-5 text-destructive" />
                                <div className="text-left">
                                  <div className="font-bold">Final Notice</div>
                                  <div className="text-xs text-muted-foreground">Strict 7-day deadline before reporting.</div>
                                </div>
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" variant="outline" className="text-emerald-600" onClick={() => updateStatus(req.id, 'done')}>
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-destructive" onClick={() => deleteRequest(req.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </main>
    </div>
  );
}