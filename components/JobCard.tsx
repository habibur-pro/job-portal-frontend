import Link from 'next/link'
import { Job } from '@/lib/data'
import { Button } from './ui/button'
import { MapPin, Briefcase, DollarSign } from 'lucide-react'

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="bg-white rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all p-6 cursor-pointer h-full flex flex-col">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
            {job.title}
          </h3>
          <p className="text-muted-foreground text-sm mt-1">{job.company}</p>
        </div>

        <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">
          {job.description}
        </p>

        <div className="space-y-2 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {job.location}
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            {job.type}
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            {job.salary}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="inline-block px-3 py-1 bg-secondary text-primary text-xs font-medium rounded-full">
            {job.category}
          </span>
          <Button className="bg-primary hover:bg-primary/90 text-white">
            View Details
          </Button>
        </div>
      </div>
    </Link>
  )
}
