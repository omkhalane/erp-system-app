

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
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
  } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"

const employees = [
  {
    name: "Sofia Davis",
    email: "sofia.davis@example.com",
    role: "Project Manager",
    salary: "$95,000",
    status: "Active",

    dataAiHint: "woman portrait",
  },
  {
    name: "Jackson Martinez",
    email: "jackson.martinez@example.com",
    role: "Lead Developer",
    salary: "$120,000",
    status: "Active",

    dataAiHint: "man portrait",
  },
  {
    name: "Isabella Rodriguez",
    email: "isabella.rodriguez@example.com",
    role: "UI/UX Designer",
    salary: "$85,000",
    status: "On Leave",

    dataAiHint: "woman face",
  },
  {
    name: "Liam Garcia",
    email: "liam.garcia@example.com",
    role: "DevOps Engineer",
    salary: "$110,000",
    status: "Active",

    dataAiHint: "man face",
  },
  {
    name: "Olivia Hernandez",
    email: "olivia.hernandez@example.com",
    role: "Junior Developer",
    salary: "$70,000",
    status: "Terminated",

    dataAiHint: "person portrait",
  },
]

const leaves = [
    {
        name: "Isabella Rodriguez",
        date: "2023-11-10 to 2023-11-12",
        reason: "Personal",
        status: "Approved",
    },
    {
        name: "Jackson Martinez",
        date: "2023-11-15",
        reason: "Sick Leave",
        status: "Pending",
    },
    {
        name: "Sofia Davis",
        date: "2023-12-20 to 2024-01-05",
        reason: "Vacation",
        status: "Approved",
    }
]

const tasks = [
    {
        id: "TASK-8782",
        title: "Deploy new feature for Project Phoenix",
        status: "In Progress",
        priority: "High",
        assignee: "Liam Garcia"
    },
    {
        id: "TASK-4321",
        title: "Design new landing page mockups",
        status: "Todo",
        priority: "Medium",
        assignee: "Isabella Rodriguez"
    },
     {
        id: "TASK-1234",
        title: "Code review for PR #123",
        status: "Done",
        priority: "Low",
        assignee: "Jackson Martinez"
    },
    {
        id: "TASK-5678",
        title: "Plan Q1 2024 roadmap",
        status: "In Progress",
        priority: "High",
        assignee: "Sofia Davis"
    }
]

export default function HRPage() {
    const getBadgeVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
            case 'approved':
                return 'default'
            case 'on leave':
            case 'pending':
                return 'secondary'
            case 'terminated':
                return 'destructive'
            default:
                return 'outline'
        }
    }

    const getTaskPriorityVariant = (priority: string) => {
        switch (priority.toLowerCase()) {
            case 'high':
                return 'destructive'
            case 'medium':
                return 'secondary'
            case 'low':
                return 'outline'
            default:
                return 'outline'
        }
    }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Human Resources</h1><span className="ml-auto text-xs text-muted-foreground">Sample data · Read only</span>
        
      </div>
      <Tabs defaultValue="employees">
        <TabsList className="h-auto flex-wrap justify-start">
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
                        
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {employees.map((employee) => (
                        <TableRow key={employee.email}>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{employee.name.split(" ").map(part=>part[0]).slice(0,2).join("")}</span>
                                <div className="font-medium">{employee.name}</div>
                            </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{employee.role}</TableCell>
                        <TableCell className="hidden md:table-cell">{employee.salary}</TableCell>
                        <TableCell>
                            <Badge variant={getBadgeVariant(employee.status) as any}>{employee.status}</Badge>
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
                    <CardDescription>Illustrative employee attendance records.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                             <Calendar
                                mode="single"
                                selected={new Date()}
                                className="rounded-md border"
                            />
                        </div>
                        <div>
                           <Card>
                               <CardHeader>
                                   <CardTitle className="text-lg">Attendance Status</CardTitle>
                               </CardHeader>
                               <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Employee</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {employees.filter(e => e.status === 'Active' || e.status === 'On Leave').map(employee => (
                                                <TableRow key={employee.email}>
                                                    <TableCell>{employee.name}</TableCell>
                                                    <TableCell>
                                                        <Badge variant={employee.status === 'On Leave' ? 'secondary' : 'default'}>{employee.status === 'On Leave' ? 'On Leave' : 'Present'}</Badge>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                               </CardContent>
                           </Card>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="leaves">
            <Card>
                <CardHeader>
                    <CardTitle>Leave Management</CardTitle>
                    <CardDescription>Sample employee leave requests.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Table>
                       <TableHeader>
                           <TableRow>
                               <TableHead>Employee</TableHead>
                               <TableHead>Date</TableHead>
                               <TableHead>Reason</TableHead>
                               <TableHead>Status</TableHead>
                               
                           </TableRow>
                       </TableHeader>
                       <TableBody>
                           {leaves.map((leave, index) => (
                               <TableRow key={index}>
                                   <TableCell>{leave.name}</TableCell>
                                   <TableCell>{leave.date}</TableCell>
                                   <TableCell>{leave.reason}</TableCell>
                                   <TableCell><Badge variant={getBadgeVariant(leave.status) as any}>{leave.status}</Badge></TableCell>
                                   
                               </TableRow>
                           ))}
                       </TableBody>
                   </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="tasks">
            <Card>
                <CardHeader>
                    <CardTitle>Task Management</CardTitle>
                    <CardDescription>Sample employee task assignments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Task ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Assignee</TableHead>
                                
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tasks.map((task) => (
                                <TableRow key={task.id}>
                                    <TableCell className="font-medium">{task.id}</TableCell>
                                    <TableCell>{task.title}</TableCell>
                                    <TableCell>
                                        <Badge variant={task.status === "Done" ? "default" : "secondary"}>{task.status}</Badge>
                                    </TableCell>
                                    <TableCell>
                                         <Badge variant={getTaskPriorityVariant(task.priority) as any}>{task.priority}</Badge>
                                    </TableCell>
                                     <TableCell>{task.assignee}</TableCell>
                                    
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
