"use client";
import { useRouter } from 'next/navigation';
import { LayoutGrid, ArrowRight, Warehouse, ChartNoAxesCombined, Users, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { GitHubLink } from '@/components/github-link';
import { useAuth } from '@/hooks/use-auth';

export default function LoginPage() {
  const router = useRouter();
  const { setDemoUser } = useAuth();
  function openDemo() {
    setDemoUser({ uid: 'demo', email: null, displayName: 'Demo workspace' });
    router.replace('/dashboard');
  }
  return (
    <main className="min-h-screen bg-background p-6 sm:p-10">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <span className="flex items-center gap-2 text-xl font-bold tracking-tight"><LayoutGrid className="h-6 w-6" />erp.io</span>
        <div className="flex items-center gap-2"><GitHubLink /><ThemeToggle /></div>
      </header>
      <section className="mx-auto grid min-h-[75vh] max-w-6xl items-center gap-12 py-12 lg:grid-cols-2">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border px-3 py-1 text-xs font-medium">Interactive demo · No account required</span>
          <h1 className="max-w-xl text-4xl font-bold tracking-tight sm:text-6xl">Your business, in one workspace.</h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">Explore a unified dashboard for inventory, sales, people, accounting and customer relationships using sample business data.</p>
          <Button size="lg" onClick={openDemo}>Open demo workspace <ArrowRight className="ml-2 h-4 w-4" /></Button>
          <p className="flex max-w-lg items-start gap-2 text-sm text-muted-foreground"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />This is a local prototype, not a secure account or live business system. Do not enter confidential information.</p>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Workspace preview</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[{name:'Inventory',detail:'Product catalog and stock',Icon:Warehouse},{name:'Sales & finance',detail:'Invoices and transactions',Icon:ChartNoAxesCombined},{name:'People & CRM',detail:'Employees and leads',Icon:Users},{name:'Overview',detail:'Sample business analytics',Icon:LayoutGrid}].map(({name,detail,Icon}) => <div key={name} className="rounded-xl border p-4"><Icon className="mb-4 h-5 w-5 text-muted-foreground"/><h2 className="font-semibold">{name}</h2><p className="mt-1 text-sm text-muted-foreground">{detail}</p></div>)}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">No password, payment or external sign-in is needed.</p>
        </div>
      </section>
    </main>
  );
}
