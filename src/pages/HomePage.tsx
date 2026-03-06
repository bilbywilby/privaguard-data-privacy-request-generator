import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Database, Lock, UserCheck, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
export function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="absolute inset-0 bg-gradient-rainbow opacity-[0.03] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
            >
              <ShieldCheck className="h-4 w-4" />
              Privacy is a Human Right
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-display font-bold tracking-tight text-balance"
            >
              Reclaim your <span className="text-gradient">digital footprint</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty"
            >
              Major data brokers sell your personal info every day. Use PrivaGuard to generate legally compliant deletion requests in seconds.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button size="lg" className="h-14 px-8 text-lg btn-gradient" onClick={() => navigate('/generator')}>
                Start Privacy Request
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg" onClick={() => navigate('/generator')}>
                Browse Directory
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
      {/* How it Works */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold font-display">How PrivaGuard Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Three simple steps to exercising your GDPR and CCPA legal rights.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Search className="h-8 w-8 text-primary" />,
                title: "Discovery",
                description: "Select from our curated list of data brokers, social giants, and credit bureaus known for hoarding user data."
              },
              {
                icon: <UserCheck className="h-8 w-8 text-primary" />,
                title: "Identity Verification",
                description: "Provide the basic details required by law to prove your identity. This information never leaves your browser."
              },
              {
                icon: <Lock className="h-8 w-8 text-primary" />,
                title: "Request Generation",
                description: "We generate robust legal language citing specific articles. Send the requests directly to their privacy offices."
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-background shadow-sm">
                <div className="p-4 rounded-full bg-primary/5">{feature.icon}</div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Trust Banner */}
      <section className="py-20 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-md space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Database className="h-5 w-5" />
                <span>Zero Data Storage</span>
              </div>
              <h2 className="text-3xl font-bold">Your information stays yours.</h2>
              <p className="text-muted-foreground">
                Unlike other "privacy" tools, PrivaGuard does not store your name, email, or address on our servers. The generator runs entirely on your device.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 w-full md:w-auto">
              <div className="p-6 border rounded-xl bg-background/50 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-1">100%</div>
                <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Client Side</div>
              </div>
              <div className="p-6 border rounded-xl bg-background/50 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-1">FREE</div>
                <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Open Access</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="py-12 border-t text-center text-muted-foreground text-sm">
        <p>© 2025 PrivaGuard. Powered by Cloudflare Durable Objects.</p>
      </footer>
    </div>
  );
}