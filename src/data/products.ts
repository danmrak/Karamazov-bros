import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Pearl Jazz Bass',
    brand: 'Pearl',
    price: 700.00,
    category: 'Basses',
    image: 'https://cdn.dyad.sh/pearl1.jpg',
    images: [
      'https://cdn.dyad.sh/pearl1.jpg',
      'https://cdn.dyad.sh/pearl2.jpg',
      'https://cdn.dyad.sh/pearl3.jpg',
      'https://cdn.dyad.sh/pearl4.jpg',
      'https://cdn.dyad.sh/pearl5.jpg',
      'https://cdn.dyad.sh/pearl6.jpg'
    ],
    description: 'A rare and exquisite vintage Pearl Jazz Bass. Features a beautiful natural ash body, maple neck with block inlays, and that classic punchy jazz tone that defined an era. This instrument has been meticulously maintained and offers professional-grade playability.',
    rating: 4.9,
    isNew: true
  },
  {
    id: '2',
    name: 'Squier Stratocaster MiK',
    brand: 'Squier',
    price: 699.00,
    category: 'Guitars',
    image: '/products/sq1.jpg',
    images: [
      '/products/sq1.jpg',
      '/products/sq2.jpg',
      '/products/sq3.jpg',
      '/products/sq4.jpg',
      '/products/sq5.jpg'
    ],
    description: 'A stunning Made in Korea (MiK) Squier Stratocaster. Known for their exceptional build quality and vintage feel, these instruments offer a classic tone and smooth playability that rivals much more expensive models.',
    rating: 4.8
  },
  {
    id: '3',
    name: 'Precision Bass American Ultra',
    brand: 'Fender',
    price: 2199.99,
    category: 'Basses',
    image: 'https://images.unsplash.com/photo-1583000292278-5951df34082a?auto=format&fit=crop&q=80&w=800',
    description: 'American Ultra is our most advanced series of guitars and basses for discerning players who demand the ultimate in precision, performance and tone.',
    rating: 4.9,
    isNew: true
  },
  {
    id: '4',
    name: 'Katana-100 MkII',
    brand: 'Boss',
    price: 369.99,
    category: 'Amps',
    image: 'https://images.unsplash.com/photo-1598116624155-240044e3933d?auto=format&fit=crop&q=80&w=800',
    description: 'Katana MkII takes the acclaimed Katana guitar amp series to the next level, turbocharging the core platform with more sounds, more effects, and more features.',
    rating: 4.7,
    isSale: true
  },
  {
    id: '5',
    name: 'Big Sky Reverb',
    brand: 'Strymon',
    price: 479.00,
    category: 'Pedals',
    image: 'https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&q=80&w=800',
    description: 'Plug into BigSky and instantly lift your sound into the stratosphere. The world below you fades into the distance, and you’re elevated into a glow of lush, majestic, radiant reverbs.',
    rating: 5.0
  },
  {
    id: '6',
    name: 'Slinky Electric Strings',
    brand: 'Ernie Ball',
    price: 6.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1618506469999-a83151a1bb3d?auto=format&fit=crop&q=80&w=800',
    description: 'Ernie Ball Slinky electric guitar strings are the world standard for quality and consistency.',
    rating: 4.9
  }
];