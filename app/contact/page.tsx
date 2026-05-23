'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <main className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            اتصل بنا
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            نحن هنا للإجابة على جميع استفساراتك ومساعدتك
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary mb-8">معلومات التواصل</h2>

            <div className="space-y-6">
              {/* Phone */}
              <a
                href="tel:+966501234567"
                className="flex gap-4 backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-6 hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">رقم الهاتف</h3>
                  <p className="text-muted-foreground">+966 50 123 4567</p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@enanforstudy.com"
                className="flex gap-4 backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-6 hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">البريد الإلكتروني</h3>
                  <p className="text-muted-foreground">info@enanforstudy.com</p>
                </div>
              </a>

              {/* Address */}
              <div className="flex gap-4 backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-6 hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">العنوان</h3>
                  <p className="text-muted-foreground">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noreferrer"
                className="flex gap-4 backdrop-blur-md bg-white/50 border border-green-500/20 rounded-2xl p-6 hover:border-green-500/50 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-green-600 mb-1">WhatsApp</h3>
                  <p className="text-muted-foreground">تحدث معنا الآن مباشرة</p>
                </div>
              </a>
            </div>

            {/* Hours */}
            <div className="mt-8 backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-6">
              <h3 className="font-bold text-primary mb-4">ساعات العمل</h3>
              <div className="space-y-2 text-muted-foreground text-sm">
                <p>الأحد - الخميس: ٩:٠٠ صباحاً - ٦:٠٠ مساءً</p>
                <p>الجمعة - السبت: مغلق</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/50 border border-white/20 rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold text-primary mb-8">أرسل لنا رسالة</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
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

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  placeholder="+966 50 123 4567"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">الرسالة *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/50 border border-white/20 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-lg transition-all"
              >
                إرسال الرسالة
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
