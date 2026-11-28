
import { Badge } from "@/components/ui/badge"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const invoices = [
  {
    invoice: "INV001",
    customer: "Liam Johnson",
    status: "Paid",
    date: "2023-06-23",
    amount: "$250.00",
  },
  {
    invoice: "INV002",
    customer: "Olivia Smith",
    status: "Pending",
    date: "2023-06-24",
    amount: "$150.00",
  },
  {
    invoice: "INV003",
    customer: "Noah Williams",
    status: "Paid",
    date: "2023-06-25",
    amount: "$350.00",
  },
  {
    invoice: "INV004",
    customer: "Emma Brown",
    status: "Overdue",
    date: "2023-05-20",
    amount: "$450.00",
  },
  {
    invoice: "INV005",
    customer: "Ava Jones",
    status: "Paid",
    date: "2023-06-27",
    amount: "$550.00",
  },
]

export default function SalesPage() {
    const getBadgeVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'paid':
                return 'default'
            case 'pending':
                return 'secondary'
            case 'overdue':
                return 'destructive'
            default:
                return 'outline'
        }
    }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Sales Invoices</h1><span className="ml-auto text-xs text-muted-foreground">Sample data · Read only</span>
        
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>
            A list of all sales invoices.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.invoice}>
                  <TableCell className="font-medium">{invoice.invoice}</TableCell>
                  <TableCell>{invoice.customer}</TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(invoice.status) as any}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell className="text-right">{invoice.amount}</TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
