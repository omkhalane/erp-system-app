

'use client'

import { Check, Sparkles, Terminal, ArrowUpCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React from 'react';
import { useAuth } from "@/hooks/use-auth";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
      "Sales & CRM Modules",
    ],
    popular: false,
    paymentLink: "https://rzp.io/rzp/8lCjiWC",
    planKey: 'starter',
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
      "Accounting Module",
      "AI-Powered Recommendations",
    ],
    popular: true,
    paymentLink: "https://rzp.io/rzp/uDbxVAhN",
    planKey: 'pro',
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
      "Higher Rate Limits",
    ],
    popular: false,
    paymentLink: "https://rzp.io/rzp/Q6GTJRl",
    planKey: 'enterprise',
  },
];

function UpgradePageInternal() {
  const { user } = useAuth();

  const getPlanName = () => {
    if (user?.email?.startsWith('pro')) return 'pro';
    if (user?.email?.startsWith('enterprise')) return 'enterprise';
    if (user?.email?.startsWith('starter')) return 'starter';
    return 'free';
  }

  const currentPlan = getPlanName();

  const getAlertContent = () => {
    switch(currentPlan) {
      case 'free':
        return {
          title: "You are currently on the Free plan.",
          description: "We recommend the <b>Pro plan</b> for the best experience and to unlock all features."
        }
      case 'starter':
         return {
          title: "You are currently on the Starter plan.",
          description: "Upgrade to <b>Pro</b> to unlock HR, Accounting and AI features."
        }
      case 'pro':
        return {
            title: "You are currently on the Pro plan.",
            description: "Upgrade to <b>Enterprise</b> for a dedicated account manager and custom integrations.",
            icon: ArrowUpCircle
        }
      default:
        return null;
    }
  }

  const alertContent = getAlertContent();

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

       {alertContent && (currentPlan !== 'enterprise') && <Alert className="max-w-2xl mb-8">
            {alertContent.icon ? <alertContent.icon className="h-4 w-4" /> : <Terminal className="h-4 w-4" />}
            <AlertTitle>{alertContent.title}</AlertTitle>
            <AlertDescription>
               <span dangerouslySetInnerHTML={{ __html: alertContent.description }} />
            </AlertDescription>
        </Alert>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex flex-col rounded-xl transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden",
              plan.popular ? "border-2 border-primary shadow-primary/20 shadow-lg" : "border",
              plan.planKey === currentPlan ? "border-2 border-primary/50" : "",
              currentPlan === 'enterprise' && plan.planKey !== 'enterprise' ? 'opacity-60' : ''
            )}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-lg z-20">
                POPULAR
              </div>
            )}
            {plan.planKey === currentPlan && (
                <div className="absolute top-0 left-0 bg-secondary text-secondary-foreground text-xs font-bold px-4 py-1 rounded-br-lg z-20">
                    CURRENT PLAN
                </div>
            )}
            <div className={cn(
                "absolute inset-0 opacity-10 blur-3xl",
                plan.popular ? "bg-primary/50" : "bg-accent/50"
            )}></div>

            <CardHeader className="relative z-10 pt-12">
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
                    asChild
                    disabled={plan.planKey === currentPlan || (currentPlan === 'pro' && plan.planKey === 'starter') || (currentPlan === 'enterprise' && plan.planKey !== 'enterprise')}
                >
                  <Link href={plan.paymentLink || "#"} target="_blank">
                    {plan.planKey === currentPlan ? "Current Plan" : `Choose ${plan.name}`}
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


export default function UpgradePage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <UpgradePageInternal />
    </React.Suspense>
  )
}
