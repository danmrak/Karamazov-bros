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
      
      {/* Features Section */}
      <section className="py-16 bg-slate-50">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white shadow-sm">
              <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Fast Shipping</h3>
                <p className="text-sm text-muted-foreground">Free 2-day shipping on all orders over $500.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white shadow-sm">
              <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Secure Warranty</h3>
                <p className="text-sm text-muted-foreground">2-year extended warranty on all premium instruments.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white shadow-sm">
              <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Expert Setup</h3>
                <p className="text-sm text-muted-foreground">Every guitar is professionally set up before shipping.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container px-4 md:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Featured Gear</h2>
              <p className="mt-4 text-lg text-muted-foreground">Hand-picked favorites from our experts.</p>
            </div>
            <Button asChild variant="link" className="text-orange-600 font-bold text-lg">
              <Link to="/products">View All <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Teasers */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative group rounded-3xl overflow-hidden aspect-[16/9] lg:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=1200" 
                alt="Guitars" 
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-3xl font-black mb-4">The Guitar Vault</h3>
                <Button asChild className="bg-white text-black hover:bg-orange-600 hover:text-white rounded-full">
                  <Link to="/products?category=Guitars">Explore Guitars</Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-rows-2 gap-8">
              <div className="relative group rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1558098329-a11cff621064?auto=format&fit=crop&q=80&w=1200" 
                  alt="Amps" 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-black mb-3">Wall of Sound</h3>
                  <Button asChild size="sm" className="bg-white text-black hover:bg-orange-600 hover:text-white rounded-full">
                    <Link to="/products?category=Amps">Shop Amps</Link>
                  </Button>
                </div>
              </div>
              <div className="relative group rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&q=80&w=1200" 
                  alt="Pedals" 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-black mb-3">Tone Sculpting</h3>
                  <Button asChild size="sm" className="bg-white text-black hover:bg-orange-600 hover:text-white rounded-full">
                    <Link to="/products?category=Pedals">View Pedals</Link>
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