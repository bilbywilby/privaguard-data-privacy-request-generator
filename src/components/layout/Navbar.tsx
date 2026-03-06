import React from 'react';
import { ShieldCheck, Menu, Settings, History } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTrackedRequests } from '@/store/tracker-store';
import { useAppStore } from '@/store/app-store';
import { differenceInDays, parseISO } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { UserTier } from "@shared/types";
export function Navbar() {
  const navigate = useNavigate();
  const requests = useTrackedRequests();
  const overdueCount = requests.filter(r =>
    r.status === 'sent' && differenceInDays(new Date(), parseISO(r.sentAt)) > 14
  ).length;
  const userTier = useAppStore(s => s.userTier);
  const monthlyUsage = useAppStore(s => s.monthlyUsage);
  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold tracking-tight">Delete-Finder</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Directory</Link>
            <Link to="/generator" className="text-sm font-medium hover:text-primary transition-colors">Generator</Link>
            <div className="relative">
              <Link to="/track" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1.5">
                <History className="h-4 w-4" /> My Tracker
              </Link>
              {overdueCount > 0 && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="absolute -top-2 -right-3 h-4 min-w-4 px-1 rounded-full bg-destructive text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                        {overdueCount}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{overdueCount} requests due for follow-up</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
            <Link to="/community" className="text-sm font-medium hover:text-primary transition-colors">Community</Link>
            <Link to="/premium" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1.5">
              {userTier === UserTier.PREMIUM ? (
                <Badge variant="outline" className="border-primary text-primary h-5 px-1.5 text-[10px] font-bold uppercase">PRO</Badge>
              ) : (
                <span className="flex items-center gap-1.5">Pricing <Badge variant="secondary" className="h-5 px-1.5 text-[10px] font-bold">{monthlyUsage}/5</Badge></span>
              )}
            </Link>
            <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
              <Settings className="h-3 w-3" /> Admin
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle className="static" />
            <Button
              variant="default"
              size="sm"
              className="hidden sm:flex btn-gradient border-none"
              onClick={() => navigate('/generator')}
            >
              Start Privacy Request
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}