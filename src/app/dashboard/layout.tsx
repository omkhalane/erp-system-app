
"use client"

import Link from "next/link"
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect } from 'react';
import {
  BookText,
  CircleUser,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShoppingCart,
  Target,
  Users,
  Warehouse,
  Check,
  Sparkles,
  ArrowUpCircle
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

function UpgradeCard({ plan }: { plan: string }) {
    return (
        <Card>
            <CardHeader className="p-4">
                <CardTitle className="font-headline text-lg">Upgrade to Pro</CardTitle>
                <CardDescription>
                    Unlock all features and get dedicated support.
                </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <Button size="sm" className="w-full" asChild>
                    <Link href={`/dashboard/upgrade`}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Upgrade
                    </Link>
                </Button>
            </CardContent>
        </Card>
    )
}

function ProSubscriptionCard({ plan }: { plan: string }) {
    return (
        <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="p-4 pb-2">
                <CardTitle className="font-headline text-lg flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Pro Plan Active
                </CardTitle>
                <CardDescription>
                    You have access to all Pro features.
                </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                 <Button size="sm" className="w-full" asChild>
                    <Link href={`/dashboard/upgrade`}>
                        <ArrowUpCircle className="mr-2 h-4 w-4" />
                        Upgrade to Enterprise
                    </Link>
                </Button>
            </CardContent>
        </Card>
    )
}

function EnterpriseSubscriptionCard() {
    return (
        <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="p-4">
                <CardTitle className="font-headline text-lg flex items-center gap-2">
                     <Sparkles className="h-5 w-5 text-primary" />
                    Enterprise Plan
                </CardTitle>
                <CardDescription>
                    You have enterprise-level access. Contact your account manager for support.
                </CardDescription>
            </CardHeader>
        </Card>
    )
}


function DashboardLayoutInternal({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isDemoUser, profile, loading } = useAuth()
  
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
    // If the user is loaded, not a demo user, and has no profile,
    // force them to the profile page.
    if (!loading && user && !isDemoUser && !profile && pathname !== '/dashboard/profile') {
      router.push('/dashboard/profile');
    }
  }, [user, profile, isDemoUser, loading, router, pathname]);
  
  const handleLogout = async () => {
    await signOut(auth)
    router.push('/login')
  }

  const getPlanName = () => {
    if (user?.email?.startsWith('pro')) return 'pro';
    if (user?.email?.startsWith('enterprise')) return 'enterprise';
    if (user?.email?.startsWith('starter')) return 'starter';
    // New users start on a free plan
    if (user && !isDemoUser) return 'free'; 
    return 'free';
  }

  const currentPlan = getPlanName();

  const navItems = [
    { href: `/dashboard`, label: "Dashboard", icon: LayoutDashboard },
    { href: `/dashboard/inventory`, label: "Inventory", icon: Warehouse, disabled: currentPlan === 'free' },
    { href: `/dashboard/sales`, label: "Sales", icon: ShoppingCart, disabled: currentPlan === 'free' },
    { href: `/dashboard/hr`, label: "HR Management", icon: Users, disabled: ['free', 'starter'].includes(currentPlan) },
    { href: `/dashboard/accounting`, label: "Accounting", icon: BookText, disabled: ['free', 'starter'].includes(currentPlan) },
    { href: `/dashboard/crm`, label: "CRM", icon: Target, disabled: currentPlan === 'free' },
  ]

  const renderSubscriptionCard = () => {
    // In a real app, you'd fetch the user's plan from your database
    if (currentPlan === 'pro') return <ProSubscriptionCard plan="pro" />;
    if (currentPlan === 'enterprise') return <EnterpriseSubscriptionCard />;
    if (currentPlan === 'starter') return <UpgradeCard plan="starter" />;
    return <UpgradeCard plan="free" />;
  }

  if (loading || (!user)) {
    return null; // or a loading spinner
  }

  // If user is not a demo user, doesn't have a profile and is not on the profile page, show nothing (or a loader)
  // This prevents the main layout from flashing before the redirect happens.
  if (!isDemoUser && !profile && pathname !== '/dashboard/profile') {
      return null;
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href={`/dashboard`} className="flex items-center gap-2 font-semibold font-headline">
              <Users className="h-6 w-6 text-primary" />
              <span>erp.io</span>
            </Link>
            <Badge variant="outline" className="ml-2 capitalize">{currentPlan}</Badge>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.disabled ? '#' : item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''} ${pathname === item.href ? 'bg-muted text-primary' : ''}`}
                  aria-disabled={item.disabled}
                  onClick={(e) => item.disabled && e.preventDefault()}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-auto p-4">
            {renderSubscriptionCard()}
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="#"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                  <Users className="h-6 w-6 text-primary" />
                  <span className="sr-only">erp.io</span>
                </Link>
                {navItems.map((item) => (
                    <Link
                    key={item.label}
                    href={item.disabled ? '#' : item.href}
                    className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    aria-disabled={item.disabled}
                    onClick={(e) => item.disabled && e.preventDefault()}
                    >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                    </Link>
                ))}
              </nav>
              <div className="mt-auto">
                {renderSubscriptionCard()}
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add a search bar here if needed */}
          </div>
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href={`/dashboard/profile`}>Profile</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href={`/dashboard/upgrade`}>Upgrade</Link></DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}><LogOut className="mr-2 h-4 w-4" />Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
            {children}
        </main>
      </div>
    </div>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <DashboardLayoutInternal>{children}</DashboardLayoutInternal>
    </React.Suspense>
  )
}
