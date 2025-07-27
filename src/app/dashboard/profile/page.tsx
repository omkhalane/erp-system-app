
'use client'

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
import { useAuth } from "@/hooks/use-auth"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function ProfilePage() {
  const { user, isDemoUser, profile, saveProfile } = useAuth();
  const [companyName, setCompanyName] = useState(profile?.companyName || '');
  const [gstInfo, setGstInfo] = useState(profile?.gstInfo || '');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await saveProfile({ companyName, gstInfo });
      toast({
        title: "Profile Saved",
        description: "Your company profile has been updated.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not save your profile. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (isDemoUser) {
    return (
      <>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Profile & Settings</h1>
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Demo Account</CardTitle>
            <CardDescription>This is a demo account. Profile settings are not available.</CardDescription>
          </CardHeader>
        </Card>
      </>
    )
  }

  return (
    <>
      <h1 className="text-lg font-semibold md:text-2xl font-headline">Profile & Settings</h1>
      <p className="text-muted-foreground">
        {!profile ? "Welcome! Please complete your company profile to get started." : "Manage your company settings and preferences."}
      </p>
      
      <div className="grid gap-6 mt-4">
        <form onSubmit={handleSaveProfile}>
          <Card>
            <CardHeader>
              <CardTitle>Company Profile</CardTitle>
              <CardDescription>Update your company's information.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input 
                    id="company-name" 
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Your Company Inc."
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="gst-info">GST Information (Optional)</Label>
                  <Input 
                    id="gst-info" 
                    value={gstInfo}
                    onChange={(e) => setGstInfo(e.target.value)}
                    placeholder="22AAAAA0000A1Z5"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </CardFooter>
          </Card>
        </form>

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
