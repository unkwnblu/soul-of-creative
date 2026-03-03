'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Upload, X, Loader2, ImageIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

type Props = {
  bucket: string
  value: string
  onChange: (url: string) => void
  label?: string
  aspectRatio?: 'square' | 'video' | 'portrait'
  required?: boolean
}

export function ImageUpload({
  bucket,
  value,
  onChange,
  label,
  aspectRatio = 'square',
  required,
}: Props) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Image must be under 10MB.')
      return
    }

    setUploadError(null)
    setUploading(true)
    try {
      const supabase = createClient()
      const ext = file.name.split('.').pop() ?? 'jpg'
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error: upErr } = await supabase.storage
        .from(bucket)
        .upload(path, file, { upsert: false })

      if (upErr) throw upErr

      const { data } = supabase.storage.from(bucket).getPublicUrl(path)
      onChange(data.publicUrl)
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const aspectClass = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
  }[aspectRatio]

  return (
    <div>
      {label && (
        <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
          {label}
          {required && <span className="text-blood ml-1">*</span>}
        </label>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      {value ? (
        <div className={`relative ${aspectClass} bg-paper/5 border border-paper/10 overflow-hidden group`}>
          <Image
            src={value}
            alt="Preview"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-ink/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.12em] bg-paper text-ink hover:bg-blood hover:text-paper transition-colors duration-150 disabled:opacity-50"
            >
              {uploading
                ? <Loader2 size={11} className="animate-spin" />
                : <Upload size={11} />}
              {uploading ? 'Uploading…' : 'Replace'}
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              disabled={uploading}
              className="flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.12em] border border-paper/40 text-paper hover:border-blood hover:text-blood transition-colors duration-150 disabled:opacity-50"
            >
              <X size={11} /> Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          disabled={uploading}
          className={`w-full ${aspectClass} border border-dashed border-paper/20 hover:border-blood/40 bg-paper/5 flex flex-col items-center justify-center gap-2 transition-colors duration-200 disabled:opacity-50 group`}
        >
          {uploading ? (
            <>
              <Loader2 size={20} className="text-ash animate-spin" />
              <span className="text-[10px] text-ash uppercase tracking-[0.12em]">Uploading…</span>
            </>
          ) : (
            <>
              <ImageIcon size={20} className="text-ash/40 group-hover:text-blood/50 transition-colors duration-150" />
              <div className="text-center">
                <p className="text-[10px] text-ash uppercase tracking-[0.12em]">Click to upload</p>
                <p className="text-[9px] text-ash/40 mt-0.5">or drag and drop · JPG, PNG, WebP · max 10MB</p>
              </div>
            </>
          )}
        </button>
      )}

      {uploadError && (
        <p className="text-[10px] text-blood mt-1.5">{uploadError}</p>
      )}
    </div>
  )
}
