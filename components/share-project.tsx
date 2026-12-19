"use client"

import { useCallback, useState } from "react"
import { Check, Link2, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { useI18n } from "@/hooks/use-i18n"

interface ShareProjectProps {
  projectTitle: string
  projectUrl: string
}

export function ShareProject({ projectTitle, projectUrl }: Readonly<ShareProjectProps>) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [hasCopied, setHasCopied] = useState(false)
  const labels = t.projects.detail

  const encodedMessage = encodeURIComponent(`Check out ${projectTitle} by Tim Hauke: ${projectUrl}`)
  const encodedUrl = encodeURIComponent(projectUrl)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(projectUrl)
      setHasCopied(true)
      toast({ title: labels.copied, description: labels.shareText })
      setTimeout(() => setHasCopied(false), 3000)
    } catch (error) {
      console.error("Copy failed", error)
      toast({
        title: labels.copyFailed,
        description: labels.copyFailedText,
        variant: "destructive",
      })
    }
  }, [projectUrl, toast, labels])

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: projectTitle, text: projectTitle, url: projectUrl })
        return
      } catch (error) {
        console.error("Share cancelled", error)
        return
      }
    }
    await handleCopy()
  }, [handleCopy, projectTitle, projectUrl])

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <Button onClick={handleShare} size="sm" className="rounded-full">
        <Share2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        {labels.share}
      </Button>
      <button
        type="button"
        onClick={() => void handleCopy()}
        className="inline-flex items-center gap-1.5 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        {hasCopied ? (
          <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        ) : (
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {hasCopied ? labels.copied : labels.copyLink}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        X
      </a>
      <a
        href={`https://wa.me/?text=${encodedMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        WhatsApp
      </a>
    </div>
  )
}
