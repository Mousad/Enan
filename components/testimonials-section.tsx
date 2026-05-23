'use client'

import { motion } from 'framer-motion'
import { testimonials } from '@/data/testimonials'
import { Star } from 'lucide-react'

export default function TestimonialsSection() {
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
   <section className="py-6 md:py-24 px-4">
  <div className="max-w-7xl mx-auto">

    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
        قصص النجاح
      </h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        اسمع من الطلاب الذين حققوا أحلامهم معنا
      </p>
    </motion.div>

    {/* Slider */}
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
    >

      {testimonials.map((testimonial) => (
        <motion.div
          key={testimonial.id}
          variants={itemVariants}
          className="min-w-[300px] md:min-w-[350px] snap-center backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg flex flex-col"
        >

          {/* Stars */}
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-accent text-accent" />
            ))}
          </div>

          {/* Quote */}
          <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">
            "{testimonial.textAr}"
          </p>

          {/* Author */}
          <div className="flex items-center gap-4 pt-4 border-t border-white/20">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="font-bold text-foreground">{testimonial.name}</h4>
              <p className="text-xs text-muted-foreground">{testimonial.program}</p>
              <p className="text-xs text-primary font-semibold">
                {testimonial.university}
              </p>
            </div>
          </div>

        </motion.div>
      ))}

    </motion.div>

  </div>
</section>
  )
}
