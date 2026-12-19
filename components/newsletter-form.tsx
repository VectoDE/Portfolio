"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Mail, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { useToast } from "@/components/ui/use-toast"
import { useI18n } from "@/hooks/use-i18n"

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  name: z.string().optional(),
})

type FormValues = z.infer<typeof formSchema>

export function NewsletterForm({ showIntro = true }: Readonly<{ showIntro?: boolean }>) {
  const { t } = useI18n()
  const copy = t.newsletterForm
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      name: "",
    },
  })

  async function onSubmit(data: FormValues) {
    setIsLoading(true)
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || copy.errorText)
      }

      toast({
        title: copy.successTitle,
        description: copy.successText,
      })
      form.reset()
    } catch (error) {
      console.error("Subscription error:", error)
      toast({
        title: copy.errorTitle,
        description: error instanceof Error ? error.message : copy.errorText,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {showIntro ? (
        <div className="text-center mb-4">
          <h3 className="text-lg font-medium">{copy.title}</h3>
          <p className="text-sm text-muted-foreground">{copy.description}</p>
        </div>
      ) : null}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder={copy.namePlaceholder} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                    <Input placeholder={copy.emailPlaceholder} className="pl-10" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {copy.subscribing}
              </>
            ) : (
              copy.subscribe
            )}
          </Button>
        </form>
      </Form>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        {copy.manageBefore}{" "}
        <Link href="/unsubscribe" className="text-primary underline-offset-4 hover:underline">
          {copy.manageLink}
        </Link>
        {copy.manageAfter}
      </p>
    </div>
  )
}
