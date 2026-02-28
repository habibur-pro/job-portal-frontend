'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'

interface ApplyFormProps {
  jobId: string
  jobTitle: string
}

export default function ApplyForm({ jobId, jobTitle }: ApplyFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resumeUrl: '',
    coverNote: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId,
          ...formData
        })
      })

      if (!response.ok) throw new Error('Failed to submit application')

      setSuccess(true)
      setFormData({ name: '', email: '', resumeUrl: '', coverNote: '' })

      setTimeout(() => {
        router.push('/jobs')
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-4xl mb-3">✓</div>
        <h3 className="font-semibold text-green-900 mb-2">Application Submitted!</h3>
        <p className="text-sm text-green-700 mb-4">
          Thank you for applying to {jobTitle}. We'll review your application soon.
        </p>
        <p className="text-xs text-green-600">Redirecting to jobs page...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="john@example.com"
        />
      </div>

      <div>
        <label htmlFor="resumeUrl" className="block text-sm font-medium text-foreground mb-2">
          Resume URL
        </label>
        <input
          type="url"
          id="resumeUrl"
          name="resumeUrl"
          value={formData.resumeUrl}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="https://example.com/resume.pdf"
        />
      </div>

      <div>
        <label htmlFor="coverNote" className="block text-sm font-medium text-foreground mb-2">
          Cover Note
        </label>
        <textarea
          id="coverNote"
          name="coverNote"
          value={formData.coverNote}
          onChange={handleChange}
          required
          rows={4}
          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          placeholder="Tell us why you're interested in this role..."
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary hover:bg-primary/90 text-white"
      >
        {loading ? 'Submitting...' : 'Submit Application'}
      </Button>
    </form>
  )
}
