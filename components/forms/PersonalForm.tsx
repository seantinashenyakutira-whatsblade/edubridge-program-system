"use client"
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { personalInfoSchema } from '../../lib/validations/applicationSchemas'
import type { z } from 'zod'
import { Button } from '../ui/Button'

type FormData = z.infer<typeof personalInfoSchema>

export function PersonalForm({ onNext }: { onNext?: (data: FormData) => void }) {
  const { register, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(personalInfoSchema)
  })

  return (
    <form onSubmit={handleSubmit(data => onNext && onNext(data))} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input {...register('firstName')} placeholder="First name" className="input" />
        <input {...register('lastName')} placeholder="Last name" className="input" />
      </div>
      <div>
        <input {...register('email')} placeholder="Email" className="input w-full" />
      </div>
      <div>
        <input {...register('phone')} placeholder="Phone" className="input w-full" />
      </div>
      <div className="flex justify-end">
        <Button type="submit">Next</Button>
      </div>
    </form>
  )
}

export default PersonalForm
