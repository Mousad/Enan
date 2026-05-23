'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4 overflow-hidden">

      {/* Background Image */}
      <Image
        src="https://i.pinimg.com/1200x/88/99/f8/8899f82ab290b75d6f27a9654aed54a1.jpg"
        alt="Hero Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            حلمك في التعليم <br />
            <span className="bg-gradient-to-r from-emerald-200 to-green-400 bg-clip-text text-transparent">
              يبدأ هنا
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            استشارات متخصصة وتوجيه احترافي لدراستك في أفضل الجامعات العالمية
          </p>

<div className="flex flex-row flex-wrap gap-4 justify-center items-center mb-12">            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/application"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-900 px-3 py-1 rounded-[7px] font-bold text-lg hover:bg-white/90 transition-all"
              >
                ابدأ الآن
                <ArrowLeft size={20} />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/countries"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white/10 px-8 py-1 rounded-[6px] font-bold text-lg transition-all"
              >
                استكشف الدول
                <ArrowLeft size={20} />
              </Link>
            </motion.div>

          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-3 gap-4 md:gap-8 mt-12"
          >
            <div className="backdrop-blur-md bg-white/10 p-4 md:p-6 rounded-2xl border border-white/20">
              <div className="text-2xl md:text-3xl font-bold text-white">500+</div>
              <p className="text-sm text-white/70">طالب مقبول</p>
            </div>

            <div className="backdrop-blur-md bg-white/10 p-4 md:p-6 rounded-2xl border border-white/20">
              <div className="text-2xl md:text-3xl font-bold text-white">180+</div>
              <p className="text-sm text-white/70">جامعة شريكة</p>
            </div>

            <div className="backdrop-blur-md bg-white/10 p-4 md:p-6 rounded-2xl border border-white/20">
              <div className="text-2xl md:text-3xl font-bold text-white">5 </div>
              <p className="text-sm text-white/70">خبرة متراكمة</p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}