import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

const activities = [
    {
        name: "Alex Thompson",
        action: "updated lead status to 'Contacted'.",
        time: "5m ago",
        avatar: "https://placehold.co/40x40.png",
        dataAiHint: "man face",
        initials: "AT"
    },
    {
        name: "System",
        action: "generated a new sales report.",
        time: "15m ago",
        avatar: "",
        initials: "S"
    },
    {
        name: "Isabella Rodriguez",
        action: "requested 3 days of leave.",
        time: "1h ago",
        avatar: "https://placehold.co/40x40.png",
        dataAiHint: "woman portrait",
        initials: "IR"
    },
    {
        name: "Admin",
        action: "added a new product 'Smart-Ink Pen'.",
        time: "2h ago",
        avatar: "",
        initials: "A"
    },
    {
        name: "Sofia Davis",
        action: "closed invoice INV003.",
        time: "4h ago",
        avatar: "https://placehold.co/40x40.png",
        dataAiHint: "person portrait",
        initials: "SD"
    },
]

export function RecentActivities() {
  return (
    <div className="space-y-8">
        {activities.map((activity, index) => (
            <div key={index} className="flex items-center">
                <Avatar className="h-9 w-9">
                <AvatarImage src={activity.avatar} alt="Avatar" data-ai-hint={activity.dataAiHint} />
                <AvatarFallback>{activity.initials}</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">
                    <span className="font-semibold">{activity.name}</span> {activity.action}
                </p>
                <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
            </div>
        ))}
    </div>
  )
}
