import { Button } from './ui/button'
import { Menu } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-6 h-6 rounded-full bg-primary"></div>
            <span className="text-lg font-bold text-foreground">Quickhire</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/jobs" className="text-sm font-medium text-foreground hover:text-primary transition">
              Find Jobs
            </Link>
            <a href="#featured" className="text-sm font-medium text-foreground hover:text-primary transition">
              Browse Companies
            </a>
            <Link href="/admin/login" className="text-sm font-medium text-foreground hover:text-primary transition">
              Admin
            </Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/jobs">
              <Button variant="ghost" className="text-foreground">
                Explore Jobs
              </Button>
            </Link>
            <Link href="/jobs">
              <Button className="bg-primary hover:bg-primary/90 text-white">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 hover:bg-secondary rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
