import { Palette, TrendingUp, Megaphone, DollarSign, Laptop, Code, Briefcase, Users } from 'lucide-react'
import { Button } from './ui/button'

export default function Categories() {
  const categories = [
    { icon: Palette, name: 'Design', jobs: '235 jobs available' },
    { icon: TrendingUp, name: 'Sales', jobs: '756 jobs available' },
    { icon: Megaphone, name: 'Marketing', jobs: '140 jobs available', highlight: true },
    { icon: DollarSign, name: 'Finance', jobs: '535 jobs available' },
    { icon: Laptop, name: 'Technology', jobs: '430 jobs available' },
    { icon: Code, name: 'Engineering', jobs: '540 jobs available' },
    { icon: Briefcase, name: 'Business', jobs: '211 jobs available' },
    { icon: Users, name: 'Human Resource', jobs: '346 jobs available' },
  ]

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Explore by <span className="text-accent">category</span>
          </h2>
          <Button variant="link" className="hidden md:inline-flex text-accent hover:text-primary">
            Show all jobs →
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className={`p-6 rounded-lg border-2 transition hover:shadow-lg cursor-pointer ${
                  category.highlight
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-foreground border-border hover:border-primary'
                }`}
              >
                <Icon className="w-8 h-8 mb-4" />
                <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                <p className={`text-sm ${category.highlight ? 'text-white/80' : 'text-gray-500'}`}>
                  {category.jobs}
                </p>
              </div>
            )
          })}
        </div>

        <Button variant="link" className="md:hidden w-full text-accent hover:text-primary mt-6">
          Show all jobs →
        </Button>
      </div>
    </section>
  )
}
