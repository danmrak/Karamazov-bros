import { Guitar, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="container px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-orange-600">
              <Guitar className="h-8 w-8" />
              <span>TONEHAUS</span>
            </Link>
            <p className="text-sm leading-relaxed">
              The ultimate destination for guitarists and bassists. We curate the best gear from around the world to help you find your perfect tone.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover:text-orange-500"><Facebook className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="hover:text-orange-500"><Twitter className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="hover:text-orange-500"><Instagram className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="hover:text-orange-500"><Youtube className="h-5 w-5" /></Button>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/products?category=Guitars" className="hover:text-orange-500 transition-colors">Electric Guitars</Link></li>
              <li><Link to="/products?category=Basses" className="hover:text-orange-500 transition-colors">Electric Basses</Link></li>
              <li><Link to="/products?category=Amps" className="hover:text-orange-500 transition-colors">Amplifiers</Link></li>
              <li><Link to="/products?category=Pedals" className="hover:text-orange-500 transition-colors">Effects Pedals</Link></li>
              <li><Link to="/products?category=Accessories" className="hover:text-orange-500 transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="hover:text-orange-500 transition-colors">Shipping Policy</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors">Warranty Info</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Join the Haus</h4>
            <p className="text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <div className="flex gap-2">
              <Input placeholder="Email address" className="bg-slate-900 border-slate-800 focus-visible:ring-orange-500" />
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">Join</Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 TONEHAUS Gear Co. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;