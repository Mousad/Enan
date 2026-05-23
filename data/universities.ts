export interface University {
  id: string
  name: string
  country: string
  ranking: number
  image: string
  description: string
  descriptionAr: string
}

export const universities: University[] = [
  {
    id: 'tsinghua',
    name: 'Tsinghua ',
    country: 'china',
    ranking: 1,
    image: 'https://images.unsplash.com/photo-1529243856184-fd5465488984?w=800',
    description: 'Leading university in engineering, technology and innovation',
    descriptionAr: 'جامعة رائدة في الهندسة والتكنولوجيا والابتكار'
  },
  {
    id: 'peking',
    name: 'Peking ',
    country: 'china',
    ranking: 2,
    image: 'https://images.unsplash.com/photo-1508780709619-79562169bc64?w=800',
    description: 'One of the oldest and most prestigious universities in China',
    descriptionAr: 'واحدة من أقدم وأعرق الجامعات في الصين'
  },
  {
    id: 'fudan',
    name: 'Fudan ',
    country: 'china',
    ranking: 3,
    image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=800',
    description: 'Top research university in Shanghai',
    descriptionAr: 'جامعة بحثية متميزة في شنغهاي'
  },
  {
    id: 'zhejiang',
    name: 'Zhejiang ',
    country: 'china',
    ranking: 4,
    image: 'https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?w=800',
    description: 'Comprehensive university with strong global reputation',
    descriptionAr: 'جامعة شاملة ذات سمعة عالمية قوية'
  },
  {
    id: 'shanghai_jiao_tong',
    name: 'Shanghai   ',
    country: 'china',
    ranking: 5,
    image: 'https://i.pinimg.com/736x/22/5e/d6/225ed64777b68c6108f4894f3da7c662.jpg',
    description: 'Advanced engineering and medical research university',
    descriptionAr: 'جامعة متقدمة في الهندسة والبحث الطبي'
  },
  {
    id: 'wuhan',
    name: 'Wuhan ',
    country: 'china',
    ranking: 6,
    image: 'https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?w=800',
    description: 'Beautiful campus and strong academic programs',
    descriptionAr: 'حرم جامعي جميل وبرامج أكاديمية قوية'
  }
]
