import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
export function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold tracking-tight">PrivaGuard</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle className="static" />
            <Button 
              variant="default" 
              className="hidden sm:flex"
              onClick={() => navigate('/generator')}
            >
              Start Request
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}