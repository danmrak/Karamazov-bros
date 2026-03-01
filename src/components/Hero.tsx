import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
      <div className="absolute inset-0 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?auto=format&fit=crop&q=80&w=2000"
          alt="Guitar background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      </div>
      
      <div className="container relative px-4 md:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-500 mb-6">
            New Arrivals: Fender American Ultra II
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Elevate Your <span className="text-orange-500">Sonic</span> Journey
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Discover the finest selection of electric guitars, basses, and boutique pedals. From legendary classics to modern innovations, we have the gear to define your sound.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 text-lg rounded-full">
              <Link to="/products">Shop Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-white border-white/20 hover:bg-white/10 px-8 py-6 text-lg rounded-full">
              <Link to="/products?category=Pedals">Explore Pedals</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;