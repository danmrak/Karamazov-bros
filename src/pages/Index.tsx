import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';

const Index = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Hero />
      
      {/* Trust Section */}
      <section className="py-20 border-y border-slate-100">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center space-y-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-slate-50 text-slate-900">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Express Delivery</h3>
              <p className="text-sm text-slate-500 font-medium">White-glove shipping on all premium instruments worldwide.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-slate-50 text-slate-900">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Lifetime Support</h3>
              <p className="text-sm text-slate-500 font-medium">Every purchase includes a lifetime of expert technical guidance.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-slate-50 text-slate-900">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Master Setup</h3>
              <p className="text-sm text-slate-500 font-medium">Professionally intonated and set up to your exact specifications.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32">
        <div className="container px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-4">
            <div>
              <h2 className="text-4xl font-black tracking-tight text-slate-900 uppercase">The Curated List</h2>
              <div className="h-1 w-20 bg-orange-600 mt-4" />
            </div>
            <Button asChild variant="link" className="text-slate-900 font-bold uppercase tracking-widest text-xs p-0 h-auto hover:text-orange-600 transition-colors">
              <Link to="/products" className="flex items-center">View Full Collection <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-32">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group h-[600px] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=1200" 
                alt="Guitars" 
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 text-center">
                <h3 className="text-5xl font-black uppercase tracking-tighter mb-6">The Vault</h3>
                <p className="max-w-xs mb-8 font-medium text-slate-200">Rare and vintage electric guitars for the serious collector.</p>
                <Button asChild className="bg-white text-slate-900 hover:bg-orange-600 hover:text-white rounded-none uppercase tracking-widest font-bold px-8 py-6">
                  <Link to="/products?category=Guitars">Explore Guitars</Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-rows-2 gap-8">
              <div className="relative group overflow-hidden">
                <img 
                  src="https://cdn.dyad.sh/pearl1.jpg" 
                  alt="Basses" 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                  <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Low End Theory</h3>
                  <Button asChild size="sm" className="bg-white text-slate-900 hover:bg-orange-600 hover:text-white rounded-none uppercase tracking-widest font-bold px-6">
                    <Link to="/products?category=Basses">Shop Basses</Link>
                  </Button>
                </div>
              </div>
              <div className="relative group overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1558098329-a11cff621064?auto=format&fit=crop&q=80&w=1200" 
                  alt="Amps" 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                  <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Amplification</h3>
                  <Button asChild size="sm" className="bg-white text-slate-900 hover:bg-orange-600 hover:text-white rounded-none uppercase tracking-widest font-bold px-6">
                    <Link to="/products?category=Amps">Shop Amps</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;