import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-50" />
      </div>
      
      <div className="container relative px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-600 mb-6">
              Est. 1984 • Premium Gear Purveyors
            </div>
            <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-7xl lg:text-8xl leading-[0.9]">
              THE <span className="text-orange-600">BROTHERS</span> VAULT.
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-600 max-w-lg">
              Karamazov Bros. brings you the world's most exclusive selection of vintage-inspired and modern high-performance instruments.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button asChild size="lg" className="bg-slate-900 hover:bg-orange-600 text-white px-10 py-8 text-lg rounded-none uppercase tracking-widest font-bold transition-all">
                <Link to="/products">Enter the Shop <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-10 py-8 text-lg rounded-none uppercase tracking-widest font-bold transition-all">
                <Link to="/products?category=Pedals">The Pedal Board</Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 bg-orange-600/10 rounded-full blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&q=80&w=1000"
              alt="Premium Guitar"
              className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;