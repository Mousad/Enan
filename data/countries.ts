export interface Country {
  id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  image: string
  universities: number
  flag: string
}

export const countries: Country[] = [
  {
    id: 'china',
    name: 'China',
    nameAr: 'الصين',
    description: 'Home to world-class universities and fast-growing education system',
    descriptionAr: 'موطن الجامعات العالمية ونظام تعليمي سريع التطور',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800',
    universities: 120,
    flag: '🇨🇳'
  },
  {
    id: 'india',
    name: 'India',
    nameAr: 'الهند',
    description: 'A hub for technology, medicine and engineering education',
    descriptionAr: 'مركز عالمي لتعليم التكنولوجيا والطب والهندسة',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
    universities: 95,
    flag: '🇮🇳'
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    nameAr: 'ماليزيا',
    description: 'Affordable international education with high quality standards',
    descriptionAr: 'تعليم دولي بتكلفة مناسبة وجودة عالية',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=800',
    universities: 40,
    flag: '🇲🇾'
  },
  {
    id: 'rwanda',
    name: 'Rwanda',
    nameAr: 'رواندا',
    description: 'Emerging education destination in Africa with modern universities',
    descriptionAr: 'وجهة تعليمية صاعدة في أفريقيا بجامعات حديثة',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800',
    universities: 25,
    flag: '🇷🇼'
  },
  
]