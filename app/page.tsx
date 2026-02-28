import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Companies from '@/components/Companies'
import Categories from '@/components/Categories'
import PostJobs from '@/components/PostJobs'
import FeaturedJobs from '@/components/FeaturedJobs'
import LatestJobs from '@/components/LatestJobs'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Companies />
      <Categories />
      <PostJobs />
      <FeaturedJobs />
      <LatestJobs />
      <Footer />
    </main>
  )
}
