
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

const transactions = [
  {
    id: "TRN001",
    date: "2023-10-26",
    description: "Office Supplies Purchase",
    category: "Office Expenses",
    amount: "-$150.00",
    type: "Debit",
  },
  {
    id: "TRN002",
    date: "2023-10-25",
    description: "Client Payment - Project Alpha",
    category: "Revenue",
    amount: "+$5,000.00",
    type: "Credit",
  },
  {
    id: "TRN003",
    date: "2023-10-24",
    description: "Monthly Software Subscription",
    category: "Software",
    amount: "-$250.00",
    type: "Debit",
  },
  {
    id: "TRN004",
    date: "2023-10-23",
    description: "Employee Payroll - October",
    category: "Salaries",
    amount: "-$15,000.00",
    type: "Debit",
  },
  {
    id: "TRN005",
    date: "2023-10-22",
    description: "Client Payment - Project Beta",
    category: "Revenue",
    amount: "+$3,500.00",
    type: "Credit",
  },
]

export default function AccountingPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Accounting</h1><span className="ml-auto text-xs text-muted-foreground">Sample data · Read only</span>
        
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>
            A log of all financial transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell className="font-medium">{transaction.description}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{transaction.category}</Badge>
                  </TableCell>
                  <TableCell className={`text-right ${transaction.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount}
                  </TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
