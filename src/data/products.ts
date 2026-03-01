import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Stratocaster Professional II',
    brand: 'Fender',
    price: 1699.99,
    category: 'Guitars',
    image: 'https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&q=80&w=800',
    description: 'The American Professional II Stratocaster draws from more than sixty years of innovation, inspiration and evolution to meet the demands of today’s player.',
    rating: 4.9,
    isNew: true
  },
  {
    id: '2',
    name: 'Les Paul Standard 60s',
    brand: 'Gibson',
    price: 2799.00,
    category: 'Guitars',
    image: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&q=80&w=800',
    description: 'The Les Paul Standard 60s has a solid mahogany body with a AA figured maple top, and a slim taper 60s-style mahogany neck with a rosewood fingerboard.',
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