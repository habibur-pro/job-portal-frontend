export default function Companies() {
  const companies = [
    'Vodafone',
    'Intel',
    'Tesla',
    'AMD',
    'Talkit'
  ]

  return (
    <section className="bg-white py-12 md:py-16 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-gray-600 text-sm font-medium mb-8 md:mb-12">
          Companies we helped grow
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {companies.map((company, index) => (
            <div
              key={index}
              className="text-gray-400 font-semibold text-lg md:text-xl hover:text-primary transition cursor-pointer"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
