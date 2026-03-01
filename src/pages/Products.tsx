import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Category } from '../types/product';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { SlidersHorizontal } from 'lucide-react';

const categories: Category[] = ['Guitars', 'Basses', 'Amps', 'Pedals', 'Accessories'];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') as Category | null;

  const filteredProducts = useMemo(() => {
    if (!categoryFilter) return products;
    return products.filter(p => p.category === categoryFilter);
  }, [categoryFilter]);

  const handleCategoryChange = (category: Category | null) => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-grow container px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">
              {categoryFilter ? categoryFilter : 'All Gear'}
            </h1>
            <p className="text-muted-foreground">Showing {filteredProducts.length} premium items</p>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <Button
              variant={!categoryFilter ? 'default' : 'outline'}
              onClick={() => handleCategoryChange(null)}
              className={!categoryFilter ? 'bg-orange-600 hover:bg-orange-700' : ''}
            >
              All
            </Button>
            {categories.map(cat => (
              <Button
                key={cat}
                variant={categoryFilter === cat ? 'default' : 'outline'}
                onClick={() => handleCategoryChange(cat)}
                className={categoryFilter === cat ? 'bg-orange-600 hover:bg-orange-700' : ''}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <Separator className="mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <SlidersHorizontal className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search criteria.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Products;