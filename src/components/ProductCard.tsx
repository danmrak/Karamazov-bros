import { Product } from '../types/product';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  
  const formattedPrice = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(product.price);

  return (
    <Card className="group overflow-hidden border-none bg-card transition-all hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {product.isNew && <Badge className="bg-orange-600 hover:bg-orange-600">New</Badge>}
          {product.isSale && <Badge variant="destructive">Sale</Badge>}
        </div>
      </Link>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{product.brand}</span>
          <div className="flex items-center gap-1 text-xs font-bold text-orange-500">
            <Star className="h-3 w-3 fill-current" />
            {product.rating}
          </div>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-2xl font-black text-foreground">
          {formattedPrice}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={() => addToCart(product)}
          className="w-full bg-slate-900 hover:bg-orange-600 text-white transition-colors rounded-lg py-6"
        >
          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;