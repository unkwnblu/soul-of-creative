'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import type { PitchCategory } from '@/types'

const pitchSchema = z.object({
  sender_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  category: z.enum(['talent', 'editorial', 'general'] as const, {
    error: 'Please select a category',
  }),
  message: z
    .string()
    .min(50, 'Message must be at least 50 characters')
    .max(2000, 'Message must be under 2000 characters'),
  portfolio_url: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
})

type PitchFormData = z.infer<typeof pitchSchema>

const categories: { value: PitchCategory; label: string; description: string }[] = [
  {
    value: 'talent',
    label: 'Talent Representation',
    description: 'Models, directors, photographers, musicians, athletes, stylists',
  },
  {
    value: 'editorial',
    label: 'Editorial Pitch',
    description: 'Story ideas, interviews, essays, and cultural criticism',
  },
  {
    value: 'general',
    label: 'General Inquiry',
    description: 'Partnerships, collaborations, and everything else',
  },
]

export default function PitchPage() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PitchFormData>({
    resolver: zodResolver(pitchSchema),
  })

  const messageLength = watch('message')?.length ?? 0
  const selectedCategory = watch('category')

  async function onSubmit(data: PitchFormData) {
    const { submitPitch } = await import('@/lib/actions/pitches')
    await submitPitch({
      sender_name: data.sender_name,
      email: data.email,
      category: data.category,
      message: data.message,
      portfolio_url: data.portfolio_url || undefined,
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-paper min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-lg text-center">
          <CheckCircle className="mx-auto mb-6 text-blood" size={48} strokeWidth={1.5} />
          <h1 className="font-editorial text-4xl font-bold italic mb-4">
            Pitch received.
          </h1>
          <p className="text-ash text-base leading-relaxed mb-8">
            We read every submission carefully. If your pitch is the right fit, we'll be in touch within 2–4 weeks. Thank you for trusting us with your work.
          </p>
          <a
            href="/pitch"
            className="inline-block px-6 py-3.5 text-xs uppercase tracking-[0.15em] font-medium border border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
          >
            Submit another pitch
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-paper">

      {/* Header */}
      <div className="border-b border-ink">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[28vh]">
          <div className="border-b lg:border-b-0 lg:border-r border-ink px-6 md:px-8 py-12 md:py-16 flex flex-col justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-ash">Work With Us</p>
            <h1 className="font-editorial text-6xl md:text-8xl font-bold italic leading-none">
              Pitch<br />Us.
            </h1>
          </div>
          <div className="px-6 md:px-8 py-8 md:py-12 flex flex-col justify-center">
            <p className="text-base leading-relaxed text-ink/70 max-w-md mb-6">
              Whether you're a writer with a story to tell, a creative seeking representation, or someone with a vision for collaboration—we want to hear from you.
            </p>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.value} className="flex items-start gap-3">
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-blood shrink-0" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.1em] mb-0.5">{cat.label}</p>
                    <p className="text-xs text-ash">{cat.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 md:px-8 py-12 md:py-16 max-w-3xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>

          {/* Category selector */}
          <fieldset>
            <legend className="text-xs uppercase tracking-[0.15em] font-medium mb-4">
              Pitch Category <span className="text-blood">*</span>
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {categories.map((cat) => (
                <label
                  key={cat.value}
                  className={`relative flex flex-col p-4 border cursor-pointer transition-colors duration-200 ${
                    selectedCategory === cat.value
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/30 hover:border-ink'
                  }`}
                >
                  <input
                    type="radio"
                    value={cat.value}
                    {...register('category')}
                    className="sr-only"
                  />
                  <span className="text-xs font-medium uppercase tracking-[0.1em] mb-1">
                    {cat.label}
                  </span>
                  <span className={`text-[10px] leading-relaxed ${selectedCategory === cat.value ? 'text-paper/60' : 'text-ash'}`}>
                    {cat.description}
                  </span>
                </label>
              ))}
            </div>
            {errors.category && (
              <p className="mt-2 text-xs text-blood">{errors.category.message}</p>
            )}
          </fieldset>

          {/* Name + Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] font-medium mb-2">
                Full Name <span className="text-blood">*</span>
              </label>
              <input
                type="text"
                placeholder="Your name"
                {...register('sender_name')}
                className="w-full px-4 py-3.5 text-sm bg-chalk border border-ink/30 focus:border-ink focus:outline-none placeholder-ash transition-colors duration-200"
              />
              {errors.sender_name && (
                <p className="mt-1.5 text-xs text-blood">{errors.sender_name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.15em] font-medium mb-2">
                Email <span className="text-blood">*</span>
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                {...register('email')}
                className="w-full px-4 py-3.5 text-sm bg-chalk border border-ink/30 focus:border-ink focus:outline-none placeholder-ash transition-colors duration-200"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-blood">{errors.email.message}</p>
              )}
            </div>
          </div>

          {/* Portfolio URL */}
          <div>
            <label className="block text-xs uppercase tracking-[0.15em] font-medium mb-2">
              Portfolio / Website <span className="text-ash font-normal">(optional)</span>
            </label>
            <input
              type="url"
              placeholder="https://yoursite.com"
              {...register('portfolio_url')}
              className="w-full px-4 py-3.5 text-sm bg-chalk border border-ink/30 focus:border-ink focus:outline-none placeholder-ash transition-colors duration-200"
            />
            {errors.portfolio_url && (
              <p className="mt-1.5 text-xs text-blood">{errors.portfolio_url.message}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs uppercase tracking-[0.15em] font-medium mb-2">
              Your Pitch <span className="text-blood">*</span>
            </label>
            <textarea
              rows={8}
              placeholder="Tell us who you are, what you're working on, and why Soul of Creatives is the right home for it. Be specific."
              {...register('message')}
              className="w-full px-4 py-3.5 text-sm bg-chalk border border-ink/30 focus:border-ink focus:outline-none placeholder-ash resize-y transition-colors duration-200"
            />
            <div className="flex items-center justify-between mt-1.5">
              {errors.message ? (
                <p className="text-xs text-blood">{errors.message.message}</p>
              ) : (
                <span />
              )}
              <span className={`text-xs ${messageLength > 2000 ? 'text-blood' : 'text-ash'}`}>
                {messageLength} / 2000
              </span>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-6 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-4 text-xs uppercase tracking-[0.15em] font-medium bg-ink text-paper hover:bg-blood disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isSubmitting ? 'Sending…' : 'Send Pitch'}
            </button>
            <p className="text-xs text-ash">
              We respond to every pitch within 2–4 weeks.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
