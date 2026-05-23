'use client'

import { motion } from 'framer-motion'
import { Users, Target, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            عن Enan For Study
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            رحلتنا في تحقيق أحلام الآلاف من الطلاب العرب
          </p>
        </div>

        {/* Story Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">قصتنا</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                بدأنا Enan For Study برؤية بسيطة: مساعدة الطلاب العرب على الوصول إلى أفضل الجامعات العالمية. منذ تأسيسنا منذ 5 سنوات، ساعدنا أكثر من 500 طالب على تحقيق أحلامهم.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                نؤمن أن التعليم الجيد حق للجميع، وليس امتياز. بفريقنا من الخبراء الملتزمين، نضمن أن كل طالب يحصل على الدعم والتوجيه الذي يستحقه.
              </p>
            </div>
            <div className="backdrop-blur-md bg-white/50 border border-white/20 rounded-3xl p-8 h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-accent mb-4">500+</div>
                <p className="text-xl text-primary font-semibold">طالب مقبول في أفضل الجامعات</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold text-primary">رسالتنا</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              توفير استشارات متخصصة وموثوقة لمساعدة الطلاب العرب على الالتحاق بأفضل الجامعات العالمية وتحقيق أهدافهم الأكاديمية.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/50 border border-white/20 rounded-2xl p-8 hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center text-white">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold text-primary">رؤيتنا</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              أن نصبح المؤسسة الرائدة في المنطقة العربية في مجال استشارات الدراسة بالخارج، مع الحفاظ على معايير الجودة العالية والنزاهة.
            </p>
          </motion.div>
        </section>

        {/* Team Section */}
       <motion.section
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="text-center"
>
  <h2 className="text-4xl font-bold text-primary mb-4">فريقنا المتخصص</h2>

  <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
    فريق من الخبراء والمستشارين المتفانين في دعم أحلامك
  </p>

  <div className="grid md:grid-cols-3 gap-8">

    {[
      {
        name: 'أحمد محمود',
        role: 'مدير عام',
        bio: 'خبرة 10 سنوات في التعليم العالي',
        image: 'https://randomuser.me/api/portraits/men/32.jpg'
      },
      {
        name: 'فاطمة علي',
        role: 'مستشار أكاديمي',
        bio: 'متخصصة في القبول الجامعي والمنح الدراسية',
        image: 'https://randomuser.me/api/portraits/women/44.jpg'
      },
      {
        name: 'محمد خالد',
        role: 'مستشار الطلاب',
        bio: 'يساعد في التأقلم والحياة الجامعية بالخارج',
        image: 'https://randomuser.me/api/portraits/men/65.jpg'
      },
    ].map((member, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        viewport={{ once: true }}
        className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-primary/40 transition-all"
      >

        {/* Image */}
        <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full border-4 border-primary/10">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-primary mb-1">
          {member.name}
        </h3>

        {/* Role */}
        <p className="text-sm font-semibold text-emerald-600 mb-3">
          {member.role}
        </p>

        {/* Bio */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {member.bio}
        </p>

      </motion.div>
    ))}

  </div>
</motion.section>
      </div>
    </main>
  )
}
