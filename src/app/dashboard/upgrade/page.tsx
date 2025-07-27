
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: 0,
    description: "View-only access to the dashboard.",
    features: [
      "Explore the interface",
      "View sample data",
      "Limited access to modules",
      "Community support",
    ],
    popular: false,
    isFree: true,
  },
  {
    name: "Starter",
    price: 20,
    description: "For small teams just getting started.",
    features: [
      "Basic Analytics",
      "Up to 100 invoices",
      "Email Support",
      "Inventory Management (up to 50 products)",
    ],
    popular: false,
    paymentLink: "https://rzp.io/rzp/8lCjiWC",
  },
  {
    name: "Pro",
    price: 69,
    description: "For growing businesses that need more power.",
    features: [
      "Advanced Analytics",
      "Unlimited Invoices",
      "Priority Support",
      "CRM Integration",
      "HR Management Module",
      "AI-Powered Recommendations",
    ],
    popular: true,
    paymentLink: "https://rzp.io/rzp/uDbxVAhN",
  },
  {
    name: "Enterprise",
    price: 150,
    description: "For large organizations with custom needs.",
    features: [
      "All Pro Features",
      "Dedicated Account Manager",
      "Custom Integrations",
      "24/7 Premium Support",
      "On-Premise Deployment Option",
    ],
    popular: false,
    paymentLink: "https://rzp.io/rzp/Q6GTJRl",
  },
];

export default function UpgradePage() {
  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter font-headline mb-4">
          Choose Your Plan
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Unlock powerful features and take your business to the next level. We have a plan for every stage of your growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex flex-col rounded-xl transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden",
              plan.popular ? "border-2 border-primary shadow-primary/20 shadow-lg" : "border",
              plan.isFree ? "bg-accent/50" : ""
            )}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-lg z-20">
                POPULAR
              </div>
            )}
            <div className={cn(
                "absolute inset-0 opacity-10 blur-3xl",
                plan.popular ? "bg-primary/50" : "bg-accent/50"
            )}></div>

            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl font-headline">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-6 relative z-10">
              {plan.isFree ? (
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>We recommend Pro!</AlertTitle>
                    <AlertDescription>
                       For the best experience and to unlock all features, choose the Pro plan.
                    </AlertDescription>
                </Alert>
              ) : (
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground ml-2">/month</span>
                </div>
              )}
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="mt-auto relative z-10 flex flex-col gap-2">
                <Button
                    className="w-full text-lg py-6"
                    variant={plan.popular ? "default" : "outline"}
                    asChild
                    disabled={plan.isFree}
                >
                  <Link href={plan.paymentLink || "#"}>
                    {plan.isFree ? "Choose a Plan" : `Choose ${plan.name}`}
                  </Link>
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>Secure payments powered by Razorpay.</p>
      </div>
    </div>
  );
}
