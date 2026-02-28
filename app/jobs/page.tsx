import { Job } from '@/lib/data'
import JobListingClient from '@/components/JobListingClient'

async function getJobs(): Promise<Job[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/api/jobs`, {
      cache: 'no-store'
    })
    if (!response.ok) throw new Error('Failed to fetch jobs')
    return response.json()
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return []
  }
}

export const metadata = {
  title: 'Job Listings - Quickhire',
  description: 'Browse all available job listings on Quickhire'
}

export default async function JobsPage() {
  const jobs = await getJobs()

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
            <a href="/jobs" className="text-primary font-semibold">Jobs</a>
            <a href="/admin" className="text-foreground hover:text-primary">Admin</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">All Jobs</h1>
          <p className="text-muted-foreground text-lg">Find your perfect opportunity</p>
        </div>

        <JobListingClient initialJobs={jobs} />
      </div>
    </main>
  )
}
