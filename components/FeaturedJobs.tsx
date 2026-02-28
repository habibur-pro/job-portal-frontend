import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Users, Briefcase, MapPin } from 'lucide-react'

export default function FeaturedJobs() {
  const jobs = [
    {
      id: 1,
      title: 'Email Marketing',
      company: 'Revolut',
      location: 'Madrid, Spain',
      types: ['Marketing', 'Design'],
      icon: '📧'
    },
    {
      id: 2,
      title: 'Brand Designer',
      company: 'Dropbox',
      location: 'San Francisco, US',
      types: ['Design', 'Business'],
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Brand Designer',
      company: 'Pitch',
      location: 'Berlin, Germany',
      types: ['Marketing'],
      icon: '🎯'
    },
    {
      id: 4,
      title: 'Virtual Assistant',
      company: 'Melio',
      location: 'Granada, Spain',
      types: ['Design'],
      icon: '✨'
    },
    {
      id: 5,
      title: 'Product Designer',
      company: 'ClassPass',
      location: 'Manchester, UK',
      types: ['Marketing', 'Design'],
      icon: '🛍️'
    },
    {
      id: 6,
      title: 'Lead Generation',
      company: 'Canva',
      location: 'Ontario, Canada',
      types: ['Design', 'Business'],
      icon: '📈'
    },
    {
      id: 7,
      title: 'Product Designer',
      company: 'Gobility',
      location: 'Marseille, France',
      types: ['Marketing'],
      icon: '🎪'
    },
    {
      id: 8,
      title: 'Data Analyst',
      company: 'Twitter',
      location: 'San Diego, US',
      types: ['Technology', 'Design'],
      icon: '📊'
    },
  ]

  return (
    <section className="bg-white py-12 md:py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured <span className="text-accent">jobs</span>
          </h2>
          <Button variant="link" className="hidden md:inline-flex text-accent hover:text-primary">
            Show all jobs →
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="p-4 md:p-6 border border-border rounded-lg hover:shadow-lg hover:border-primary transition group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center text-xl">
                  {job.icon}
                </div>
                <Badge variant="outline" className="text-xs">Full Time</Badge>
              </div>

              <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition">
                {job.title}
              </h3>

              <p className="text-sm text-gray-600 mb-3">{job.company}</p>

              <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                <MapPin className="w-3 h-3" />
                {job.location}
              </div>

              <div className="flex gap-1 flex-wrap">
                {job.types.map((type, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {type}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Button variant="link" className="md:hidden w-full text-accent hover:text-primary mt-6">
          Show all jobs →
        </Button>
      </div>
    </section>
  )
}
