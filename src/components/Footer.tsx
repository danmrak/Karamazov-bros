import { Guitar, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 text-slate-600 pt-24 pb-12">
      <div className="container px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-slate-900">
              <div className="bg-slate-900 text-white p-1 rounded">
                <Guitar className="h-6 w-6" />
              </div>
              <span className="uppercase tracking-[0.2em]">Karamazov <span className="text-orange-600">Bros.</span></span>
            </Link>
            <p className="text-sm leading-relaxed font-medium">
              Curating the finest sonic tools for the modern musician. From the stage to the studio, we provide the gear that defines generations.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-slate-900 hover:text-white transition-all"><Facebook className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-slate-900 hover:text-white transition-all"><Twitter className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-slate-900 hover:text-white transition-all"><Instagram className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-slate-900 hover:text-white transition-all"><Youtube className="h-4 w-4" /></Button>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-8">Collections</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/products?category=Guitars" className="hover:text-orange-600 transition-colors">Electric Guitars</Link></li>
              <li><Link to="/products?category=Basses" className="hover:text-orange-600 transition-colors">Electric Basses</Link></li>
              <li><Link to="/products?category=Amps" className="hover:text-orange-600 transition-colors">Amplifiers</Link></li>
              <li><Link to="/products?category=Pedals" className="hover:text-orange-600 transition-colors">Effects Pedals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-8">The House</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="#" className="hover:text-orange-600 transition-colors">Our Story</Link></li>
              <li><Link to="#" className="hover:text-orange-600 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="#" className="hover:text-orange-600 transition-colors">Warranty</Link></li>
              <li><a href="mailto:erufu.no.koe@gmail.com" className="hover:text-orange-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-sm mb-6 font-medium">Join the inner circle for exclusive drops and private sales.</p>
            <div className="flex flex-col gap-3">
              <Input placeholder="Email address" className="bg-slate-50 border-slate-200 focus-visible:ring-slate-900 rounded-none" />
              <Button className="bg-slate-900 hover:bg-orange-600 text-white rounded-none uppercase tracking-widest font-bold text-xs py-6">Subscribe</Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <p>© 2024 Karamazov Bros. Gear Co. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-slate-900 transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-slate-900 transition-colors">Terms</Link>
            <Link to="#" className="hover:text-slate-900 transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;