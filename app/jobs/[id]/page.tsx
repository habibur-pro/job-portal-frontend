import { Job } from '@/lib/data'
import { Button } from '@/components/ui/button'
import ApplyForm from '@/components/ApplyForm'
import { MapPin, Briefcase, DollarSign, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface JobDetailPageProps {
  params: Promise<{ id: string }>
}

async function getJob(id: string): Promise<Job | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/api/jobs/${id}`, {
      cache: 'no-store'
    })
    if (!response.ok) return null
    return response.json()
  } catch (error) {
    console.error('Error fetching job:', error)
    return null
  }
}

export async function generateMetadata({ params }: JobDetailPageProps) {
  const { id } = await params
  const job = await getJob(id)

  return {
    title: job ? `${job.title} at ${job.company} - Quickhire` : 'Job Not Found',
    description: job?.description || 'Job listing on Quickhire'
  }
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params
  const job = await getJob(id)

  if (!job) {
    return (
      <main className="min-h-screen bg-background">
        <header className="border-b border-border bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-primary">
              Quickhire
            </a>
            <nav className="hidden md:flex gap-8">
              <a href="/" className="text-foreground hover:text-primary">Home</a>
              <a href="/jobs" className="text-foreground hover:text-primary">Jobs</a>
              <a href="/admin" className="text-foreground hover:text-primary">Admin</a>
            </nav>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Job Not Found</h1>
          <p className="text-muted-foreground mb-8">The job you're looking for doesn't exist.</p>
          <Link href="/jobs">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              Back to Jobs
            </Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-primary">
            Quickhire
          </a>
          <nav className="hidden md:flex gap-8">
            <a href="/" className="text-foreground hover:text-primary">Home</a>
            <a href="/jobs" className="text-foreground hover:text-primary">Jobs</a>
            <a href="/admin" className="text-foreground hover:text-primary">Admin</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/jobs" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-border p-8">
              {/* Header */}
              <div className="mb-8">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-secondary text-primary text-xs font-medium rounded-full mb-4">
                    {job.category}
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{job.title}</h1>
                <p className="text-2xl text-muted-foreground">{job.company}</p>
              </div>

              {/* Job Details Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-border">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">Location</span>
                  </div>
                  <p className="text-foreground font-semibold">{job.location}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Briefcase className="w-4 h-4" />
                    <span className="text-sm font-medium">Type</span>
                  </div>
                  <p className="text-foreground font-semibold">{job.type}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm font-medium">Salary</span>
                  </div>
                  <p className="text-foreground font-semibold">{job.salary}</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">About This Role</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">{job.description}</p>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-primary font-bold mt-1">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Apply Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border p-8 sticky top-24">
              <h2 className="text-2xl font-bold text-foreground mb-6">Apply Now</h2>
              <ApplyForm jobId={job.id} jobTitle={job.title} />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
