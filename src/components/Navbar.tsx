import { ShoppingCart, Search, Menu, Guitar, Trash2, Plus, Minus, MoreHorizontal, Mail, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "./ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const Navbar = () => {
  const { cart, totalItems, totalPrice, updateQuantity, removeFromCart } = useCart();

  const formattedTotal = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(totalPrice);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-slate-900">
          <div className="bg-slate-900 text-white p-1 rounded">
            <Guitar className="h-6 w-6" />
          </div>
          <span className="uppercase tracking-[0.2em]">Karamazov <span className="text-orange-600">Bros.</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
          <Link to="/" className="transition-colors hover:text-orange-600">Home</Link>
          <Link to="/products" className="transition-colors hover:text-orange-600">Collections</Link>
          <Link to="/products?category=Guitars" className="transition-colors hover:text-orange-600">Guitars</Link>
          <Link to="/products?category=Basses" className="transition-colors hover:text-orange-600">Basses</Link>
          <Link to="/products?category=Amps" className="transition-colors hover:text-orange-600">Amps</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="transition-colors hover:text-orange-600 h-8 w-8">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-none border-slate-200">
              <DropdownMenuLabel className="uppercase tracking-widest text-[10px] font-black text-slate-400">Contact Us</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-default focus:bg-slate-50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-tighter">
                  <Mail className="h-3 w-3 text-orange-600" /> Email
                </div>
                <span className="text-sm font-medium text-slate-600">erufu.no.koe@gmail.com</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-default focus:bg-slate-50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-tighter">
                  <Phone className="h-3 w-3 text-orange-600" /> Phone
                </div>
                <span className="text-sm font-medium text-slate-600">+385 99 853 5918</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search the vault..."
              className="pl-8 bg-muted/50 border-none focus-visible:ring-slate-900"
            />
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="uppercase tracking-widest font-black">Your Vault Selection</SheetTitle>
              </SheetHeader>
              
              <div className="flex-grow overflow-y-auto py-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="h-12 w-12 mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-500 font-medium">Your cart is empty</p>
                    <Button asChild variant="link" className="text-orange-600 mt-2">
                      <Link to="/products">Browse the collection</Link>
                    </Button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="h-20 w-20 rounded-lg overflow-hidden bg-slate-50 border shrink-0">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-sm uppercase leading-tight mb-1">{item.name}</h4>
                        <p className="text-xs text-slate-500 font-bold mb-2">{item.brand}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border rounded-md">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-slate-50"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 text-xs font-bold">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-slate-50"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-sm">
                          {new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <SheetFooter className="border-t pt-6 flex-col sm:flex-col gap-4">
                  <div className="flex justify-between items-center w-full mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Subtotal</span>
                    <span className="text-2xl font-black">{formattedTotal}</span>
                  </div>
                  <Button className="w-full bg-slate-900 hover:bg-orange-600 text-white py-6 rounded-none uppercase tracking-widest font-bold">
                    Proceed to Checkout
                  </Button>
                </SheetFooter>
              )}
            </SheetContent>
          </Sheet>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;