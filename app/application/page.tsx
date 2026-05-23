'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone, Mail } from 'lucide-react'
import { useState } from 'react'

export default function ApplicationPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    university: '',
    program: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      university: '',
      program: '',
      message: '',
    })
  }

  return (
    <main className="min-h-screen pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            ابدأ رحلتك معنا
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            اختر الطريقة الأسهل للتواصل معنا والبدء في العملية
          </p>
        </div>

       

        {/* Application Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="backdrop-blur-md bg-white/50 border border-white/20 rounded-3xl p-8 md:p-12"
        >
          <h2 className="text-3xl font-bold text-primary mb-8">نموذج التقديم</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">الاسم الكامل *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">البريد الإلكتروني *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">رقم الهاتف *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  placeholder="+966 50 123 4567"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">الجامعة المطلوبة</label>
                <input
                  type="text"
                  name="university"
                  value={formData.university}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  placeholder="Oxford, Harvard, etc..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">التخصص المطلوب</label>
              <input
                type="text"
                name="program"
                value={formData.program}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="الهندسة، الطب، الأعمال..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">رسالة إضافية</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="أخبرنا عن أحلامك وطموحاتك..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-lg transition-all"
            >
              إرسال الطلب
            </button>
          </form>
        </motion.div>

         {/* Quick Contact Options */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          <motion.a
            href="https://wa.me/966501234567"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-8 hover:border-green-500/50 transition-all text-center group"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <MessageCircle size={32} />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">WhatsApp</h3>
            <p className="text-muted-foreground text-sm">تحدث معنا مباشرة على الواتس</p>
          </motion.a>

          <motion.a
            href="tel:+966501234567"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all text-center group"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">اتصل بنا</h3>
            <p className="text-muted-foreground text-sm">+966 50 123 4567</p>
          </motion.a>

          <motion.a
            href="mailto:info@enanforstudy.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all text-center group"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <Mail size={32} />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">البريد الإلكتروني</h3>
            <p className="text-muted-foreground text-sm">info@enanforstudy.com</p>
          </motion.a>
        </div>
      </div>
    </main>
  )
}
