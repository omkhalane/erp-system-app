import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
    Activity,
    CreditCard,
    DollarSign,
    Users,
    Warehouse,
    ShoppingCart
} from "lucide-react"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { SalesChart } from "@/components/dashboard/sales-chart"
import { LeadsBySourceChart } from "@/components/dashboard/leads-chart"

export default function Dashboard() {
  const kpiData = [
    { title: "Total Revenue", value: "$45,231.89", change: "+20.1% from last month", icon: DollarSign },
    { title: "Active Users", value: "+2350", change: "+180.1% from last month", icon: Users },
    { title: "Sales", value: "+12,234", change: "+19% from last month", icon: CreditCard },
    { title: "Inventory Count", value: "573", change: "201 since last hour", icon: Warehouse },
    { title: "Open Invoices", value: "32", change: "+2 since yesterday", icon: ShoppingCart },
    { title: "Leads", value: "128", change: "+12 this week", icon: Activity },
  ]
  
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
      <p className="text-sm text-muted-foreground">Illustrative metrics and activity from sample data, not live business results.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
        {kpiData.map((kpi, index) => (
            <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        {kpi.title}
                    </CardTitle>
                    <kpi.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{kpi.value}</div>
                    <p className="text-xs text-muted-foreground">
                        {kpi.change}
                    </p>
                </CardContent>
            </Card>
        ))}
      </div>
      <div className="grid gap-4 mt-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="min-w-0 lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Sales Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <SalesChart />
          </CardContent>
        </Card>
        <Card className="min-w-0 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
            <CardDescription>An overview of the latest events in your system.</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivities />
          </CardContent>
        </Card>
      </div>
       <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Leads by Source</CardTitle>
             <CardDescription>See where your leads are coming from.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <LeadsBySourceChart />
          </CardContent>
        </Card>
      </div>
    </>
  )
}
