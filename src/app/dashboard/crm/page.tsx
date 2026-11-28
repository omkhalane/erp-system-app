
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

const leads = [
  {
    name: "Alex Thompson",
    company: "Innovate Inc.",
    status: "New",
    lastContact: "2023-10-25",
    email: "alex.t@innovate.com",
  },
  {
    name: "Samantha Ray",
    company: "DataCorp",
    status: "Contacted",
    lastContact: "2023-10-22",
    email: "s.ray@datacorp.com",
  },
  {
    name: "Marcus Chen",
    company: "Future Solutions",
    status: "Qualified",
    lastContact: "2023-10-20",
    email: "m.chen@futuresolutions.com",
  },
  {
    name: "Elena Rodriguez",
    company: "QuantumLeap",
    status: "Proposal Sent",
    lastContact: "2023-10-18",
    email: "elena.r@quantumleap.io",
  },
  {
    name: "David Miller",
    company: "Synergy Systems",
    status: "Negotiation",
    lastContact: "2023-10-15",
    email: "d.miller@synergysystems.net",
  },
];

export default function CRMPage() {
    const getBadgeVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'new':
                return 'default'
            case 'contacted':
                return 'secondary'
            case 'qualified':
                return 'outline'
            case 'proposal sent':
                return 'default'
            case 'negotiation':
                return 'destructive'
            default:
                return 'outline'
        }
    }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Leads</h1><span className="ml-auto text-xs text-muted-foreground">Sample data · Read only</span>
        
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Customer Relationship Management</CardTitle>
          <CardDescription>
            Explore sample leads and customer interactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Last Contact</TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.email}>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{lead.company}</TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(lead.status) as any}>{lead.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{lead.lastContact}</TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
