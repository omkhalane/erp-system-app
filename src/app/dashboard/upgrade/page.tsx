
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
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
  },
];

function RazorpayIcon() {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.21484 12.8389L10.7424 12.8389L8.33968 16.6373L5.21484 12.8389Z" fill="white"/>
        <path d="M12.1982 5.3623L5.21289 17.5H9.2996L14.7749 8.23932L12.1982 5.3623Z" fill="url(#paint0_linear_1_2)"/>
        <path d="M11.7588 5.3623L14.7749 8.23932L18.7882 17.5H14.7015L11.7588 5.3623Z" fill="url(#paint1_linear_1_2)"/>
        <defs>
        <linearGradient id="paint0_linear_1_2" x1="9.9939" y1="5.3623" x2="9.9939" y2="17.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#528FF0"/>
        <stop offset="1" stopColor="#486AB7"/>
        </linearGradient>
        <linearGradient id="paint1_linear_1_2" x1="15.2735" y1="5.3623" x2="15.2735" y2="17.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#528FF0"/>
        <stop offset="1" stopColor="#6499F2"/>
        </linearGradient>
        </defs>
      </svg>
    )
}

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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex flex-col rounded-xl transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden",
              plan.popular ? "border-2 border-primary shadow-primary/20 shadow-lg" : "border"
            )}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-lg">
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
              <div className="flex items-baseline">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground ml-2">/month</span>
              </div>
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
                >
                    Choose {plan.name}
                </Button>
                <Button
                    className="w-full text-lg py-6 bg-[#528FF0] hover:bg-[#486AB7] text-white"
                >
                    <RazorpayIcon />
                    Pay with Razorpay
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       <div className="mt-8 text-center text-sm text-muted-foreground">
        {/* Placeholder for Razorpay script loading */}
        <p>Secure payments powered by Razorpay.</p>
      </div>
    </div>
  );
}
