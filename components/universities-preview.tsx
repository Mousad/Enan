'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { universities } from '@/data/universities'
import { Trophy, ArrowLeft } from 'lucide-react'

export default function UniversitiesPreviewSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            جامعات عالمية رائدة
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            التحق بأفضل الجامعات المصنفة عالمياً
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2"
        >
          {universities.slice(0, 6).map((uni, index) => (
            <motion.div
              key={uni.id}
              variants={itemVariants}
              className="group backdrop-blur-md bg-white/50 border border-white/20 rounded-[12px] overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-semibold text-sm flex items-center gap-1">
                  <Trophy size={16} />
                  #{uni.ranking}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {uni.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {uni.descriptionAr}
                </p>

                <Link
                  href={`/universities#${uni.id}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all text-sm"
                >
                   المزيد
                  <ArrowLeft size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/universities"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-lg"
          >
            عرض جميع الجامعات
            <ArrowLeft size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
