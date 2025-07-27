import Link from "next/link"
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
  Check
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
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

const SubscriptionTiers = () => {
    const plans = [
      { name: "Starter", price: 20, features: ["Basic Analytics", "Up to 100 invoices", "Email Support"] },
      { name: "Pro", price: 69, features: ["Advanced Analytics", "Unlimited Invoices", "Priority Support", "CRM Integration"], popular: true },
      { name: "Enterprise", price: 150, features: ["All Pro Features", "Dedicated Account Manager", "Custom Integrations"] }
    ];

    return (
        <div className="space-y-2">
            {plans.map(plan => (
                <Card key={plan.name} className={`p-2 ${plan.popular ? 'border-primary' : ''}`}>
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-semibold text-sm">{plan.name}</h4>
                            <p className="text-lg font-bold">${plan.price}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
                        </div>
                        <Button size="sm" variant={plan.popular ? 'default' : 'outline'} asChild>
                            <Link href="/dashboard/profile">Choose</Link>
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/inventory", label: "Inventory", icon: Warehouse },
    { href: "/dashboard/sales", label: "Sales", icon: ShoppingCart },
    { href: "/dashboard/hr", label: "HR Management", icon: Users },
    { href: "/dashboard/accounting", label: "Accounting", icon: BookText },
    { href: "/dashboard/crm", label: "CRM", icon: Target },
  ]

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold font-headline">
              <Users className="h-6 w-6 text-primary" />
              <span>erp.io</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-auto p-4">
            <Card>
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle className="font-headline text-lg">Upgrade to Pro</CardTitle>
                <CardDescription>
                  Unlock more features and get dedicated support.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <SubscriptionTiers />
              </CardContent>
            </Card>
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
                    href={item.href}
                    className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
                    >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                    </Link>
                ))}
              </nav>
              <div className="mt-auto">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Upgrade to Pro</CardTitle>
                    <CardDescription>
                      Unlock more features and get dedicated support.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SubscriptionTiers />
                  </CardContent>
                </Card>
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
              <DropdownMenuItem asChild><Link href="/dashboard/profile">Profile</Link></DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/login">Logout</Link></DropdownMenuItem>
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
