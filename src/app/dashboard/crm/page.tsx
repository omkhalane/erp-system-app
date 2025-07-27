import { MoreHorizontal, PlusCircle, BrainCircuit } from "lucide-react"

import { Badge } from "@/components/ui/badge"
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { RecommendDialog } from "@/components/crm/recommend-dialog"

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
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Leads</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Lead
            </span>
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Customer Relationship Management</CardTitle>
          <CardDescription>
            Manage your leads and customer interactions.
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
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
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
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <RecommendDialog lead={lead} />
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Log Interaction</DropdownMenuItem>
                          <DropdownMenuItem>Convert to Customer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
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
