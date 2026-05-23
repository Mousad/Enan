'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from "next/image";


export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'الرئيسية', href: '/' },
    { label: 'الدول', href: '/countries' },
    { label: 'الجامعات', href: '/universities' },
    { label: 'عننا', href: '/about' },
    { label: 'اتصل بنا', href: '/contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
       <Link href="/" className="flex items-center gap-2">
  <div className="relative w-14 h-14 overflow-hidden rounded-lg">
    <Image
  src="https://instagram.fcai19-7.fna.fbcdn.net/v/t51.82787-15/670962912_18079228991185772_6537818246094815923_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=Mzg3MzAzOTI2MjQ5MzIzODIyMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuODUzLnNkci5yZWd1bGFyX3Bob3RvLkMzIn0%3D&_nc_ohc=Doh9kD9pjJ0Q7kNvwGAJAK2&_nc_oc=AdoR5Nb7ey5MOm3_sCIezczHFONb1OYblhlxDM_nBJMAtZebhKsxId7nN-MF2YI3LyM&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcai19-7.fna&_nc_gid=JjwQ0bwYADol91qZBLYWwQ&_nc_ss=7a22e&oh=00_Af6JVIO_x2na3nElw2ERrKXVE9EqYRhyAU-PZLqVNaRBoQ&oe=6A175A98"
  alt="Enan Logo"
  width={200}
  height={60}
  className="object-contain"
/>
  </div>
</Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/application"
              className="bg-primary hover:bg-white/80 text-primary-foreground px-6 py-2 rounded-lg font-semibold transition-all text-sm"
            >
              تقديم الآن
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/application"
              className="block mt-4 bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              تقديم الآن
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
