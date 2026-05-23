'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">Enan</h3>
            <p className="text-sm opacity-90">
              منصة متخصصة في استشارات الدراسة بالخارج للطلاب العرب
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">الروابط السريعة</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/countries" className="hover:opacity-80 transition">الدول</Link></li>
              <li><Link href="/universities" className="hover:opacity-80 transition">الجامعات</Link></li>
              <li><Link href="/about" className="hover:opacity-80 transition">عننا</Link></li>
              <li><Link href="/application" className="hover:opacity-80 transition">التقديم</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">اتصل بنا</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+966 1234 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@enanforstudy.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>الرياض، السعودية</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 Enan For Study. جميع الحقوق محفوظة.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="#" className="hover:opacity-80 transition">سياسة الخصوصية</Link>
              <Link href="#" className="hover:opacity-80 transition">الشروط والأحكام</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
