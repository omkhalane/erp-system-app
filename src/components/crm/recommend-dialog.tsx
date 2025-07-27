"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { BrainCircuit, Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import {
  recommendContactTime,
  type RecommendContactTimeOutput,
} from "@/ai/flows/recommend-contact-time"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

const formSchema = z.object({
  pastInteractions: z.string().min(10, {
    message: "Please provide some details about past interactions.",
  }),
  leadData: z.string().min(10, {
    message: "Please provide some details about the lead.",
  }),
})

type RecommendDialogProps = {
  lead: {
    name: string
    company: string
    email: string
  }
}

export function RecommendDialog({ lead }: RecommendDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [recommendation, setRecommendation] =
    useState<RecommendContactTimeOutput | null>(null)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pastInteractions:
        "Initial email sent on 2023-10-22. Follow-up call on 2023-10-25, left voicemail.",
      leadData: `Lead: ${lead.name}, Company: ${lead.company}. Industry seems to be tech solutions. Based in California (PST).`,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)
    setRecommendation(null)
    try {
      const result = await recommendContactTime(values)
      setRecommendation(result)
    } catch (error) {
      console.error("Failed to get recommendation:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get a recommendation. Please try again.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1">
          <BrainCircuit className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Recommend Time
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            AI-Powered Contact Recommendation
          </DialogTitle>
          <DialogDescription>
            Get the optimal time to contact {lead.name} based on available
            data.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-4">
                <h3 className="font-semibold">Provide Context</h3>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                        control={form.control}
                        name="pastInteractions"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Past Interactions</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="e.g., Emailed on Monday, called on Wednesday..."
                                className="resize-none h-24"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="leadData"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Lead Data</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="e.g., Job title, industry, location..."
                                className="resize-none h-24"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                         <Button type="submit" disabled={loading} className="w-full">
                            {loading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : <Sparkles className="mr-2 h-4 w-4" />}
                            Generate Recommendation
                        </Button>
                    </form>
                </Form>
            </div>
            <div className="flex flex-col items-center justify-center">
                {loading && (
                    <div className="text-center space-y-2">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                        <p className="text-muted-foreground">AI is thinking...</p>
                    </div>
                )}
                {recommendation && (
                    <Card className="w-full bg-primary/5">
                        <CardHeader>
                            <CardTitle className="font-headline text-lg flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary" />
                                Recommendation
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-primary">Recommended Time</h4>
                                <p>{recommendation.recommendedContactTime}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold text-primary">Reasoning</h4>
                                <p className="text-sm text-muted-foreground">{recommendation.reasoning}</p>
                            </div>
                        </CardContent>
                    </Card>
                )}
                 {!loading && !recommendation && (
                    <div className="text-center text-muted-foreground p-8 border-dashed border-2 rounded-lg">
                        <p>Your AI recommendation will appear here.</p>
                    </div>
                )}
            </div>

        </div>
      </DialogContent>
    </Dialog>
  )
}
