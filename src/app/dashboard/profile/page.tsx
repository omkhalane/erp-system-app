
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

export default function ProfilePage() {
  return (
    <>
      <h1 className="text-lg font-semibold md:text-2xl font-headline">Profile & Settings</h1>
      
      <div className="grid gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Company Profile</CardTitle>
            <CardDescription>Update your company's information.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input id="company-name" defaultValue="Innovate Inc." />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="gst-info">GST Information</Label>
                <Input id="gst-info" defaultValue="22AAAAA0000A1Z5" />
              </div>
            </form>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button>Save</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Enabled Modules</CardTitle>
            <CardDescription>Select which ERP modules are active for your company.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between space-x-2 p-2 rounded-md hover:bg-accent">
                <Label htmlFor="inventory-module" className="flex flex-col space-y-1">
                    <span>Inventory Management</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Track product details, quantity, and reorder levels.
                    </span>
                </Label>
                <Switch id="inventory-module" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2 p-2 rounded-md hover:bg-accent">
                <Label htmlFor="sales-module" className="flex flex-col space-y-1">
                    <span>Sales Invoicing</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Create and manage sales invoices.
                    </span>
                </Label>
                <Switch id="sales-module" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2 p-2 rounded-md hover:bg-accent">
                <Label htmlFor="hr-module" className="flex flex-col space-y-1">
                    <span>HR Management</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Manage employees, attendance, leaves, and tasks.
                    </span>
                </Label>
                <Switch id="hr-module" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2 p-2 rounded-md hover:bg-accent">
                <Label htmlFor="accounting-module" className="flex flex-col space-y-1">
                    <span>Accounting</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Record and categorize accounting transactions.
                    </span>
                </Label>
                <Switch id="accounting-module" defaultChecked />
            </div>
             <Separator />
            <div className="flex items-center justify-between space-x-2 p-2 rounded-md hover:bg-accent">
                <Label htmlFor="crm-module" className="flex flex-col space-y-1">
                    <span>CRM</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Track customer interactions, status, and follow-up actions.
                    </span>
                </Label>
                <Switch id="crm-module" defaultChecked />
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button>Save Module Settings</Button>
          </CardFooter>
        </Card>
      </div>
    </>
  )
}
