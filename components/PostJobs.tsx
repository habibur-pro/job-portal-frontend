import { Button } from './ui/button'

export default function PostJobs() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="bg-primary text-white p-8 md:p-12 rounded-xl space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-2">
                Start posting
              </h2>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                jobs today
              </h2>
            </div>

            <p className="text-white/80 text-base leading-relaxed">
              Reach actively looking talents with quality job ads.
            </p>

            <Button className="bg-white text-primary hover:bg-white/90 font-semibold">
              Sign Up for Free
            </Button>
          </div>

          {/* Right Dashboard Mock */}
          <div className="hidden md:block relative">
            <div className="bg-gray-100 rounded-lg p-6 space-y-4 shadow-lg">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              
              <div className="space-y-3">
                <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="bg-gradient-to-b from-primary to-primary/80 h-20 rounded"></div>
                  <div className="bg-gradient-to-b from-accent to-accent/80 h-20 rounded"></div>
                  <div className="bg-gradient-to-b from-emerald-500 to-emerald-600 h-20 rounded"></div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">12</div>
                    <div className="text-xs text-gray-500">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">67</div>
                    <div className="text-xs text-gray-500">Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">5</div>
                    <div className="text-xs text-gray-500">Applicants</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
