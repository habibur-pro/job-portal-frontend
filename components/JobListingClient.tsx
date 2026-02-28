'use client'

import { useState, useMemo } from 'react'
import { Job } from '@/lib/data'
import JobCard from './JobCard'
import { Button } from './ui/button'
import { Search, MapPin } from 'lucide-react'

interface JobListingClientProps {
  initialJobs: Job[]
}

export default function JobListingClient({ initialJobs }: JobListingClientProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedLocation, setSelectedLocation] = useState<string>('')

  // Get unique categories and locations
  const categories = useMemo(() => {
    const cats = new Set(initialJobs.map(job => job.category))
    return Array.from(cats).sort()
  }, [initialJobs])

  const locations = useMemo(() => {
    const locs = new Set(initialJobs.map(job => job.location))
    return Array.from(locs).sort()
  }, [initialJobs])

  // Filter jobs based on search and filters
  const filteredJobs = useMemo(() => {
    return initialJobs.filter(job => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = !selectedCategory || job.category === selectedCategory
      const matchesLocation = !selectedLocation || job.location === selectedLocation

      return matchesSearch && matchesCategory && matchesLocation
    })
  }, [initialJobs, searchTerm, selectedCategory, selectedLocation])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-lg border border-border p-6 sticky top-24">
          <h3 className="text-lg font-semibold text-foreground mb-6">Filters</h3>

          {/* Search */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Search Jobs
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Job title or company"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Location
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            >
              <option value="">All Locations</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Clear Filters */}
          <Button
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('')
              setSelectedLocation('')
            }}
            variant="outline"
            className="w-full"
          >
            Clear Filters
          </Button>

          {/* Results Count */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              {filteredJobs.length} of {initialJobs.length} jobs found
            </p>
          </div>
        </div>
      </div>

      {/* Jobs List */}
      <div className="lg:col-span-3">
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-border p-12 text-center">
            <p className="text-muted-foreground text-lg">No jobs found matching your criteria.</p>
            <Button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('')
                setSelectedLocation('')
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
