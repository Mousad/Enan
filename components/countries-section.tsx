'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { countries } from '@/data/countries'
import { ArrowLeft } from 'lucide-react'

export default function CountriesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            اختر وجهتك
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            استكشف أفضل الدول الدراسية حول العالم مع فرص تعليمية متنوعة
          </p>
        </motion.div>

       <motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="grid grid-cols-2 md:grid-cols-6 gap-2"
>
  {countries.map((country, index) => (
    <motion.div
      key={country.id}
      variants={itemVariants}
      className={index === 2 ? "md:col-start-3 md:col-span-2" : ""}
    >
      <Link href={`/countries#${country.id}`}>
        <div className="group cursor-pointer relative h-44 md:h-72 rounded-[12px] overflow-hidden border border-white/20 hover:border-primary/50 transition-all duration-300">
          
          <img
            src={country.image}
            alt={country.nameAr}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4">
            
            <div className="text-3xl mb-2">{country.flag}</div>
            <h3 className="text-xl font-bold text-white mb-1">
              {country.nameAr}
            </h3>
            <p className="text-sm text-white/80 mb-3">
              {country.universities} جامعة
            </p>

            <div className="flex items-center gap-2 text-accent font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              اكتشف أكثر
              <ArrowLeft size={16} />
            </div>

          </div>

        </div>
      </Link>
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
            href="/countries"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            عرض جميع الدول
            <ArrowLeft size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
