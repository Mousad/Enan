'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const steps = [
  { number: 1, title: 'التقييم الأولي', description: 'نقيّم مستواك الأكاديمي والإمكانيات' },
  { number: 2, title: 'اختيار الجامعات', description: 'نختار الجامعات المناسبة لك' },
  { number: 3, title: 'تجهيز الملفات', description: 'نساعدك في تجهيز جميع المستندات' },
  { number: 4, title: 'التقديم', description: 'نتولى عملية التقديم بالكامل' },
  { number: 5, title: 'المتابعة', description: 'نتابع حالتك حتى القبول النهائي' },
]

export default function TimelineSection() {
  return (
    <section className="py-24 px-4 bg-white">
      
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          رحلتك معنا
        </h2>
        <p className="text-gray-600 text-lg">
          خطوات بسيطة توصلك للقبول في أفضل الجامعات
        </p>
      </div>

      {/* Steps */}
    <div className="max-w-6xl mx-auto grid grid-cols-2 gap-6 justify-items-center">

  {steps.map((step, index) => (
    <motion.div
      key={step.number}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`
        relative group w-full max-w-sm
        ${index === 4 ? "col-span-2 justify-self-center" : ""}
      `}
    >

      {/* Big Background Number */}
      <div className="absolute -top-6 right-4 text-8xl font-bold text-primary/5 select-none">
        {step.number}
      </div>

      {/* Card */}
      <div className="relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full text-center">

        <div className="flex items-center justify-center mb-4">
          <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
            {step.number}
          </span>
        </div>

        <h3 className="text-xl font-bold text-primary mb-2">
          {step.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          {step.description}
        </p>

        <div className="mt-6 h-[2px] w-0 group-hover:w-full mx-auto transition-all duration-300 bg-gradient-to-r from-primary to-emerald-500" />

      </div>

    </motion.div>
  ))}

</div>
    </section>
  )
}