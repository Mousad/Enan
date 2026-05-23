export interface Testimonial {
  id: string
  name: string
  university: string
  country: string
  text: string
  textAr: string
  image: string
  program: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'محمد أحمد',
    university: 'University of Oxford',
    country: 'المملكة المتحدة',
    text: 'Enan helped me navigate the entire application process smoothly',
    textAr: 'ساعدتني إينان في التقديم بسهولة وكفاءة',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    program: 'هندسة'
  },
  {
    id: '2',
    name: 'فاطمة علي',
    university: 'Harvard University',
    country: 'الولايات المتحدة',
    text: 'The guidance and support from Enan made my dream a reality',
    textAr: 'جعلتني إينان حلمي واقعاً بفضل التوجيه والدعم',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    program: 'الطب'
  },
  {
    id: '3',
    name: 'أحمد حسن',
    university: 'University of Toronto',
    country: 'كندا',
    text: 'Best decision to work with Enan for my abroad studies',
    textAr: 'أفضل قرار اتخذته هو التعاون مع إينان',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    program: 'الأعمال'
  },
  {
    id: '4',
    name: 'ليلى محمود',
    university: 'University of Melbourne',
    country: 'أستراليا',
    text: 'Professional team with exceptional knowledge and experience',
    textAr: 'فريق احترافي يتمتع بخبرة استثنائية',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    program: 'العلوم'
  }
]
