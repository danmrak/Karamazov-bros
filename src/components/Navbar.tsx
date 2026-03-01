import { ShoppingCart, Search, Menu, Guitar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-orange-600">
          <Guitar className="h-8 w-8" />
          <span>TONEHAUS</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="transition-colors hover:text-orange-600">Home</Link>
          <Link to="/products" className="transition-colors hover:text-orange-600">Shop All</Link>
          <Link to="/products?category=Guitars" className="transition-colors hover:text-orange-600">Guitars</Link>
          <Link to="/products?category=Amps" className="transition-colors hover:text-orange-600">Amps</Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search gear..."
              className="pl-8 bg-muted/50 border-none focus-visible:ring-orange-500"
            />
          </div>
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">
              0
            </span>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;