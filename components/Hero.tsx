import { Button } from './ui/button'
import { Search, MapPin } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="bg-white py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                Discover
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                more than
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-accent mb-4">
                5000+ Jobs
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-accent to-primary rounded-full"></div>
            </div>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
              Great platform for the job seeker that searching for new career heights and passionate about startups.
            </p>

            {/* Search Bar */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 bg-secondary px-4 py-3 rounded-lg border border-border">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Job title or keyword"
                    className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-gray-400"
                  />
                </div>
                <div className="flex-1 flex items-center gap-2 bg-secondary px-4 py-3 rounded-lg border border-border">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Florence, Italy"
                    className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                <p className="text-xs text-gray-500">
                  Popular: UI Designer, UX Researcher, Android, Admin
                </p>
                <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-6">
                  Search my job
                </Button>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden md:block h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl transform -skew-y-3"></div>
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src="/hero-professional.jpg"
                alt="Professional job seeker"
                width={320}
                height={400}
                className="rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
