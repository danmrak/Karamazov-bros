import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Separator } from '../components/ui/separator';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === id);
  const [mainImage, setMainImage] = useState(product?.image || '');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Button asChild><Link to="/products">Back to Shop</Link></Button>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(product.price);

  const allImages = product.images || [product.image];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      <main className="flex-grow container px-4 md:px-8 py-12">
        <Link to="/products" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-orange-600 mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-6 gap-2">
              {allImages.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${mainImage === img ? 'border-orange-600' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em]">{product.brand}</span>
                {product.isNew && <Badge className="bg-orange-600">New Arrival</Badge>}
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4 uppercase">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-400">({product.rating} Rating)</span>
              </div>
              <p className="text-4xl font-black text-slate-900 mb-8">{formattedPrice}</p>
              <p className="text-slate-600 leading-relaxed text-lg mb-10">
                {product.description}
              </p>
            </div>

            <div className="space-y-6 mb-12">
              <Button 
                onClick={() => addToCart(product)}
                className="w-full bg-slate-900 hover:bg-orange-600 text-white py-8 text-lg rounded-none uppercase tracking-widest font-bold transition-all"
              >
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <Zap className="h-5 w-5 mx-auto mb-2 text-slate-900" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter block">Fast Ship</span>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <ShieldCheck className="h-5 w-5 mx-auto mb-2 text-slate-900" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter block">Warranty</span>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <Truck className="h-5 w-5 mx-auto mb-2 text-slate-900" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter block">Secure</span>
                </div>
              </div>
            </div>

            <Separator className="mb-8" />
            
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-xs text-slate-900">Specifications</h4>
              <ul className="grid grid-cols-2 gap-y-2 text-sm font-medium text-slate-500">
                <li>Category: {product.category}</li>
                <li>Condition: Mint</li>
                <li>Availability: In Stock</li>
                <li>SKU: KB-{product.id}00{product.brand.substring(0,2).toUpperCase()}</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;