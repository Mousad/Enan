import { countries } from '@/data/countries'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'الدول - Enan For Study',
  description: 'استكشف أفضل الدول الدراسية حول العالم',
}

export default function CountriesPage() {
  return (
    <main className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            استكشف دول الدراسة
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            تعرف على الجامعات والبرامج المتاحة في كل دولة
          </p>
        </div>

        {/* Countries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {countries.map((country) => (
            <div
              key={country.id}
              id={country.id}
              className="backdrop-blur-md bg-white/50 border border-white/20 rounded-3xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg group"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={country.image}
                  alt={country.nameAr}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-6 right-6 text-6xl">{country.flag}</div>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold text-primary mb-2">
                  {country.nameAr}
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  {country.descriptionAr}
                </p>

                <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 mb-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-bold text-primary">{country.universities}</span> جامعة متاحة
                  </p>
                </div>

                <Link
                  href="/universities"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  استكشف الجامعات
                  <ArrowLeft size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
