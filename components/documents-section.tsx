'use client'

import { motion } from 'framer-motion'
import { FileText, Check } from 'lucide-react'

const documents = [
  'جواز السفر',
  'شهادات المدرسة',
  'نتائج IELTS/TOEFL',
  'رسائل التوصية',
  'بيان المقصد',
  'كشف حسابات بنكي',
]

export default function DocumentsSection() {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  }

  return (

    
  <section className="py-16 md:py-24 px-4 bg-white">
  <div className="max-w-7xl mx-auto">

    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
        تواصل معنا
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        نحن هنا لمساعدتك في بدء رحلتك الدراسية إلى الصين
      </p>
    </div>

    {/* Content */}
    <div className="grid md:grid-cols-2 gap-10">

      {/* Map */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-[270px] md:h-[450px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.70331718737!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583f6f7c3a7b3b%3A0x2c0e2c0c0c0c0c0!2sCairo!5e0!3m2!1sen!2seg!4v0000000000"
          width="100%"
          height="100%"
          loading="lazy"
          className="border-0"
        />
      </div>

      {/* Contact Info + Form */}
      <div className="flex flex-col gap-6">

        

        {/* Form */}
        <div className="p-6 rounded-2xl border border-gray-200 shadow-sm">

          <h3 className="text-xl font-bold text-primary mb-4">
            أرسل رسالة
          </h3>

          <div className="flex flex-col gap-3">

            <input
              type="text"
              placeholder="الاسم"
              className="p-3 border rounded-lg outline-none focus:border-primary"
            />

            <input
              type="email"
              placeholder="البريد الإلكتروني"
              className="p-3 border rounded-lg outline-none focus:border-primary"
            />

            <textarea
              placeholder="رسالتك"
              rows={4}
              className="p-3 border rounded-lg outline-none focus:border-primary"
            />

            <button className="bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary/90 transition">
              إرسال
            </button>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>
  )
}
