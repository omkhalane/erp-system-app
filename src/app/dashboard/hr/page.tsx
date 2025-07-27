import Image from "next/image"
import { MoreHorizontal, PlusCircle } from "lucide-react"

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
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
  } from "@/components/ui/tabs"

const employees = [
  {
    name: "Sofia Davis",
    email: "sofia.davis@example.com",
    role: "Project Manager",
    salary: "$95,000",
    status: "Active",
    avatarUrl: "https://placehold.co/40x40.png",
    dataAiHint: "woman portrait",
  },
  {
    name: "Jackson Martinez",
    email: "jackson.martinez@example.com",
    role: "Lead Developer",
    salary: "$120,000",
    status: "Active",
    avatarUrl: "https://placehold.co/40x40.png",
    dataAiHint: "man portrait",
  },
  {
    name: "Isabella Rodriguez",
    email: "isabella.rodriguez@example.com",
    role: "UI/UX Designer",
    salary: "$85,000",
    status: "On Leave",
    avatarUrl: "https://placehold.co/40x40.png",
    dataAiHint: "woman face",
  },
  {
    name: "Liam Garcia",
    email: "liam.garcia@example.com",
    role: "DevOps Engineer",
    salary: "$110,000",
    status: "Active",
    avatarUrl: "https://placehold.co/40x40.png",
    dataAiHint: "man face",
  },
  {
    name: "Olivia Hernandez",
    email: "olivia.hernandez@example.com",
    role: "Junior Developer",
    salary: "$70,000",
    status: "Terminated",
    avatarUrl: "https://placehold.co/40x40.png",
    dataAiHint: "person portrait",
  },
]

export default function HRPage() {
    const getBadgeVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
                return 'default'
            case 'on leave':
                return 'secondary'
            case 'terminated':
                return 'destructive'
            default:
                return 'outline'
        }
    }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Human Resources</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Employee
            </span>
          </Button>
        </div>
      </div>
      <Tabs defaultValue="employees">
        <TabsList>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="leaves">Leaves</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>
        <TabsContent value="employees">
            <Card>
                <CardHeader>
                <CardTitle>Employees</CardTitle>
                <CardDescription>
                    Manage your company's employees.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead className="hidden md:table-cell">Role</TableHead>
                        <TableHead className="hidden md:table-cell">Salary</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>
                        <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {employees.map((employee) => (
                        <TableRow key={employee.email}>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <Image src={employee.avatarUrl} alt={employee.name} width={40} height={40} className="rounded-full" data-ai-hint={employee.dataAiHint} />
                                <div className="font-medium">{employee.name}</div>
                            </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{employee.role}</TableCell>
                        <TableCell className="hidden md:table-cell">{employee.salary}</TableCell>
                        <TableCell>
                            <Badge variant={getBadgeVariant(employee.status) as any}>{employee.status}</Badge>
                        </TableCell>
                        <TableCell>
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
                                <DropdownMenuItem>View Profile</DropdownMenuItem>
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="attendance">
            <Card>
                <CardHeader>
                    <CardTitle>Attendance</CardTitle>
                    <CardDescription>Track employee attendance.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Attendance tracking system coming soon.</p>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="leaves">
            <Card>
                <CardHeader>
                    <CardTitle>Leave Management</CardTitle>
                    <CardDescription>Manage employee leave requests.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Leave management system coming soon.</p>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="tasks">
            <Card>
                <CardHeader>
                    <CardTitle>Task Management</CardTitle>
                    <CardDescription>Assign and track employee tasks.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Task management system coming soon.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
