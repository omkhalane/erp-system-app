"use client";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { BookText, LayoutGrid, LayoutDashboard, LogOut, Menu, Settings, ShoppingCart, Target, Users, Warehouse, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle';
import { GitHubLink } from '@/components/github-link';
import { useAuth } from '@/hooks/use-auth';

const nav = [
  { href:'/dashboard', label:'Overview', Icon:LayoutDashboard },
  { href:'/dashboard/inventory', label:'Inventory', Icon:Warehouse },
  { href:'/dashboard/sales', label:'Sales', Icon:ShoppingCart },
  { href:'/dashboard/hr', label:'Human resources', Icon:Users },
  { href:'/dashboard/accounting', label:'Accounting', Icon:BookText },
  { href:'/dashboard/crm', label:'CRM', Icon:Target },
  { href:'/dashboard/profile', label:'Workspace settings', Icon:Settings },
];
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open,setOpen] = useState(false);
  useEffect(() => { if (!loading && !user) router.replace('/login'); }, [loading,user,router]);
  const active = pathname?.replace(/\/$/,'');
  const navigation = <nav aria-label="Workspace navigation" className="grid gap-1">{nav.map(({href,label,Icon}) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active===href?'page':undefined} className={'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors '+(active===href?'bg-primary text-primary-foreground':'text-muted-foreground hover:bg-muted hover:text-foreground')}><Icon className="h-4 w-4 shrink-0"/>{label}</Link>)}</nav>;
  if (!user || loading) return <div role="status" className="grid min-h-screen place-items-center"><Loader2 className="h-6 w-6 animate-spin"/><span className="sr-only">Opening workspace</span></div>;
  return <div className="min-h-screen md:grid md:grid-cols-[240px_minmax(0,1fr)]">
    <aside className="sticky top-0 hidden h-screen flex-col border-r bg-card p-4 md:flex">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2 px-3 text-xl font-bold"><LayoutGrid className="h-6 w-6"/>erp.io</Link>
      {navigation}
      <div className="mt-auto rounded-xl border bg-muted/40 p-4 text-sm"><p className="font-semibold">Demo workspace</p><p className="mt-1 text-muted-foreground">Sample data. No live services or billing.</p></div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur lg:px-6">
        <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><Button variant="outline" size="icon" className="md:hidden" aria-label="Open navigation"><Menu className="h-5 w-5"/></Button></SheetTrigger><SheetContent side="left"><SheetTitle className="mb-6">erp.io workspace</SheetTitle>{navigation}</SheetContent></Sheet>
        <span className="text-sm font-semibold">{nav.find(item=>item.href===active)?.label || 'Workspace'}</span>
        <span className="ml-auto rounded-full border px-2 py-1 text-xs text-muted-foreground">Demo</span>
        <GitHubLink /><ThemeToggle/><Button variant="ghost" size="icon" aria-label="Exit demo" onClick={()=>{logout();router.replace('/login')}}><LogOut className="h-4 w-4"/></Button>
      </header>
      <main className="mx-auto flex max-w-[1600px] min-w-0 flex-col gap-4 p-4 lg:gap-6 lg:p-6">{children}</main>
    </div>
  </div>;
}
