export type Category = 'Guitars' | 'Basses' | 'Amps' | 'Pedals' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: Category;
  image: string;
  images?: string[];
  description: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
}