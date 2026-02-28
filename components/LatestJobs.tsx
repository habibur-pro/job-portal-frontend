import { Button } from './ui/button'
import { Badge } from './ui/badge'

export default function LatestJobs() {
  const jobs = [
    {
      id: 1,
      title: 'Social Media Assistant',
      company: 'Nomad',
      location: 'Paris, France',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '📱'
    },
    {
      id: 2,
      title: 'Social Media Assistant',
      company: 'Notify',
      location: 'Paris, France',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '📲'
    },
    {
      id: 3,
      title: 'Brand Designer',
      company: 'Dropbox',
      location: 'San Francisco, US',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '🎨'
    },
    {
      id: 4,
      title: 'Brand Designer',
      company: 'Miro',
      location: 'San Francisco, US',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '🖼️'
    },
    {
      id: 5,
      title: 'Interactive Developer',
      company: 'TechFlow',
      location: 'Hamburg, Germany',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '⚙️'
    },
    {
      id: 6,
      title: 'Interactive Developer',
      company: 'Ubodify',
      location: 'Hamburg, Germany',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '🔧'
    },
    {
      id: 7,
      title: 'HR Manager',
      company: 'Picsilor',
      location: 'Lucerne, Switzerland',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '👥'
    },
    {
      id: 8,
      title: 'HR Manager',
      company: 'Wopify',
      location: 'Lucerne, Switzerland',
      types: ['Full Time', 'Marketing', 'Design'],
      icon: '🏢'
    },
  ]

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Latest <span className="text-accent">jobs open</span>
          </h2>
          <Button variant="link" className="hidden md:inline-flex text-accent hover:text-primary">
            Show all jobs →
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="p-6 border border-border rounded-lg hover:shadow-lg hover:border-primary transition group cursor-pointer flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                {job.icon}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition">
                  {job.title}
                </h3>

                <p className="text-sm text-gray-600 mb-2">{job.company}</p>

                <p className="text-xs text-gray-500 mb-4">{job.location}</p>

                <div className="flex gap-2 flex-wrap">
                  {job.types.map((type, index) => (
                    <Badge
                      key={index}
                      variant={index === 0 ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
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
