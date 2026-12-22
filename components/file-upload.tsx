"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Upload, X, File } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FileUploadProps {
  id: string
  label: string
  value?: string
  onChange: (value: string) => void
  accept?: string
  maxSize?: number // in MB
  isImage?: boolean
}

const SAFE_IMAGE_SOURCE = /^(?:https?:\/\/|blob:|data:image\/|\/)/i

function isSafeImageSource(value: string | null): value is string {
  return value !== null && SAFE_IMAGE_SOURCE.test(value)
}

async function uploadFileToServer(file: File): Promise<{ imageUrl: string; originalName?: string }> {
  const formData = new FormData()
  formData.append("file", file)

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: "Failed to upload file" }))
    throw new Error(errorData.error || "Failed to upload file")
  }

  const data: { imageUrl?: string; originalName?: string } = await response.json()

  if (!data.imageUrl) {
    throw new Error("Upload response missing file URL")
  }

  return { imageUrl: data.imageUrl, originalName: data.originalName }
}

export function FileUpload({
  id,
  label,
  value,
  onChange,
  accept = "image/*",
  maxSize = 5,
  isImage = true,
}: Readonly<FileUploadProps>) {
  const [preview, setPreview] = useState<string | null>(value || null)
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setPreview(value || null)
    if (value) {
      const segments = value.split("/")
      const derivedFileName = segments.at(-1) ?? null
      setFileName((current) => current ?? derivedFileName)
    } else {
      setFileName(null)
    }
  }, [value])

  // Check file size (convert maxSize from MB to bytes) and type
  const validateFile = (file: File): string | null => {
    if (file.size > maxSize * 1024 * 1024) {
      return `File size exceeds ${maxSize}MB limit`
    }
    if (isImage && !file.type.startsWith("image/")) {
      return "Selected file is not an image"
    }
    return null
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const validationError = validateFile(file)
    setError(validationError)
    if (validationError) return

    const previousPreview = preview
    let temporaryPreview: string | null = null

    if (isImage) {
      temporaryPreview = URL.createObjectURL(file)
      setPreview(temporaryPreview)
    } else {
      setPreview(null)
    }

    try {
      setIsUploading(true)
      setFileName(file.name)

      const data = await uploadFileToServer(file)

      onChange(data.imageUrl)
      if (data.originalName) {
        setFileName(data.originalName)
      }
      setPreview(isImage ? data.imageUrl : null)
      if (temporaryPreview) {
        URL.revokeObjectURL(temporaryPreview)
      }
    } catch (uploadError) {
      console.error("File upload error:", uploadError)
      setError(uploadError instanceof Error ? uploadError.message : "Failed to upload file")
      setFileName(null)
      setPreview(previousPreview)
      if (temporaryPreview) {
        URL.revokeObjectURL(temporaryPreview)
      }
    } finally {
      setIsUploading(false)
    }
  }

  const clearFile = () => {
    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview)
    }
    setPreview(null)
    setFileName(null)
    onChange("")
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const fileKind = isImage ? "Image" : "File"

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>

      <div className="flex flex-col gap-3">
        {isImage && isSafeImageSource(preview) && (
          <div className="relative h-[150px] w-full max-w-[200px] overflow-hidden rounded-md border">
            {/* Scheme allowlist above, URI encoding here: the preview URL is user-controlled. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={encodeURI(preview)}
              alt="Preview"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2 h-6 w-6 rounded-full"
              onClick={clearFile}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}

        {isImage && preview && !isSafeImageSource(preview) && (
          <div className="flex items-center gap-2 p-3 border rounded-md bg-muted/20 max-w-md">
            <File className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm truncate flex-1">{fileName || "Preview not available"}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFile}
              className="h-7 px-2 text-destructive"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Remove
            </Button>
          </div>
        )}

        {!isImage && value && (
          <div className="flex items-center gap-2 p-3 border rounded-md bg-muted/20 max-w-md">
            <File className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm truncate flex-1">{fileName || "File uploaded"}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFile}
              className="h-7 px-2 text-destructive"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Remove
            </Button>
          </div>
        )}

        {(isImage && !isSafeImageSource(preview)) || (!isImage && !value) ? (
          <div className="flex items-center gap-2">
            <Input
              ref={fileInputRef}
              id={id}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className={`gap-2 ${!isImage ? "w-auto" : "h-32 w-full border-dashed"}`}
              disabled={isUploading}
            >
              <Upload className="h-4 w-4" />
              {isUploading ? "Uploading..." : `Upload ${fileKind}`}
            </Button>
          </div>
        ) : null}

        {error && <p className="text-sm text-destructive">{error}</p>}
        {isUploading && !error && (
          <p className="text-xs text-muted-foreground">Uploading file, please wait...</p>
        )}
        <p className="text-xs text-muted-foreground">
          Accepted formats: {accept.replace("image/*", "JPG, PNG, GIF, etc.")}. Max size: {maxSize}
          MB
        </p>
      </div>
    </div>
  )
}
