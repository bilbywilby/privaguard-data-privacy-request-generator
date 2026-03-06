import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ShieldCheck, ArrowUpCircle, Users, CheckCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
export function CommunityPage() {
  const leaderboard = [
    { name: "PrivacyPro_99", reputation: 1240, contributions: 45 },
    { name: "EraserKing", reputation: 980, contributions: 32 },
    { name: "DigitalGhost", reputation: 850, contributions: 28 },
    { name: "DataGuardian", reputation: 720, contributions: 21 },
    { name: "OptOut_Now", reputation: 640, contributions: 18 },
  ];
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        <header className="mb-12 text-center space-y-4">
          <Badge className="mb-2" variant="outline">Delete-Finder Community</Badge>
          <h1 className="text-4xl md:text-6xl font-display font-bold">Help us index the web</h1>
          <p className="text-body max-w-2xl mx-auto">
            Delete-Finder is powered by people like you. Verify instructions, submit new services, and earn reputation points.
          </p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" /> Verification Queue
              </h2>
              <div className="grid gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="hover:border-primary/50 transition-colors">
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-lg">InsecureDataService.com</span>
                          <Badge variant="secondary" className="text-[10px]">Data Broker</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Needs 5 more votes to reach "Verified" status.</p>
                      </div>
                      <Button variant="outline" size="sm" className="gap-2">
                        Audit Steps <CheckCircle className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
            <section className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10">
              <div className="max-w-xl space-y-6">
                <h2 className="text-3xl font-bold">Earn Reputation</h2>
                <div className="grid gap-4">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold">Verify Instructions (+10 pts)</p>
                      <p className="text-sm text-muted-foreground">Upvote or downvote existing steps based on your experience.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <ArrowUpCircle className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold">Submit Corrections (+50 pts)</p>
                      <p className="text-sm text-muted-foreground">Fix broken links or outdated deactivation flows.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" /> Leaderboard
                </CardTitle>
                <CardDescription>Top privacy contributors this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {leaderboard.map((user, i) => (
                    <div key={user.name} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-muted-foreground w-4">{i + 1}</span>
                        <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center font-bold text-xs">
                          {user.name[0]}
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary transition-colors">{user.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold">{user.reputation} pts</div>
                        <div className="text-[10px] text-muted-foreground">{user.contributions} edits</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-primary text-primary-foreground border-none">
              <CardContent className="pt-6 text-center space-y-4">
                <Users className="h-12 w-12 mx-auto opacity-50" />
                <h3 className="font-bold">Community-First</h3>
                <p className="text-xs opacity-80 leading-relaxed">
                  We believe privacy is a human right. Join 12,000+ users maintaining the web's largest deletion directory.
                </p>
                <Button variant="secondary" className="w-full text-xs font-bold">Join Discord</Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}