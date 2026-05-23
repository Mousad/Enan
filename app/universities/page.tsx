import { universities } from '@/data/universities'
import { Trophy, MapPin } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'الجامعات - Enan For Study',
  description: 'استكشف أفضل الجامعات العالمية',
}

export default function UniversitiesPage() {
  return (
    <main className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            الجامعات الشريكة
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            اختر من بين أفضل الجامعات المصنفة عالمياً
          </p>
        </div>

        {/* Universities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni) => (
            <div
              key={uni.id}
              id={uni.id}
              className="backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold flex items-center gap-2">
                  <Trophy size={18} />
                  #{uni.ranking}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {uni.name}
                </h3>

                <p className="text-sm text-muted-foreground mb-6">
                  {uni.descriptionAr}
                </p>

                <div className="flex items-center gap-2 text-primary font-semibold mb-6">
                  <MapPin size={16} />
                  <span className="text-sm">{uni.country}</span>
                </div>

                <Link
                  href="/application"
                  className="inline-flex items-center gap-2 w-full justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold transition-all text-sm"
                >
                  تقديم الآن
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
