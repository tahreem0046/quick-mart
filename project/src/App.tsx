import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartSidebar from './components/CartSidebar';
import AuthModal from './components/AuthModal';
import CheckoutModal from './components/CheckoutModal';
import { categories, sampleProducts } from './data/sampleData';
import { Category, Product } from './types';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return sampleProducts.filter(product => {
      const matchesSearch = !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || product.category === selectedCategory.name;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
  };

  const handleBackToAll = () => {
    setSelectedCategory(null);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const scrollToProducts = () => {
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedProduct(null);
    setIsCartOpen(false);
    setIsAuthModalOpen(false);
    setIsCheckoutModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductModal = () => {
    setSelectedProduct(null);
  };

  const isSearching = searchQuery.trim().length > 0;

  // When search is cleared, scroll back to top so all products are visible
  useEffect(() => {
    if (!isSearching && !selectedCategory) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isSearching, selectedCategory]);

  return (
    <AuthProvider>
      <CartProvider>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="min-h-screen bg-transparent"
        >
          <Header
            onSearchChange={setSearchQuery}
            onCartClick={() => setIsCartOpen(true)}
            onAuthClick={() => setIsAuthModalOpen(true)}
            onLogoClick={handleLogoClick}
          />

          <AnimatePresence mode="wait">
            {isSearching ? (
              // Search mode: hide hero/categories, show only results
              <motion.div
                key="search"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="py-4 border-b border-slate-200/70"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                    {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for &ldquo;{searchQuery}&rdquo;
                  </p>
                </div>
              </motion.div>
            ) : !selectedCategory ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Hero onShopClick={scrollToProducts} />
                <CategoryGrid
                  categories={categories}
                  onCategoryClick={handleCategoryClick}
                />
              </motion.div>
            ) : (
              <motion.div
                key="category"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="py-4 border-b border-slate-200/70 flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={handleBackToAll}
                        className="flex items-center space-x-2 text-green-700 hover:text-green-800 text-xs font-black uppercase tracking-widest transition-colors"
                      >
                        <span>← Back</span>
                      </button>
                      <span className="text-slate-200">|</span>
                      <span className="text-slate-900 font-black uppercase tracking-[0.2em] text-[10px]">{selectedCategory.name}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <main id="products-section" className={`pb-20 ${isSearching || selectedCategory ? 'pt-28' : ''}`}>
            <ProductGrid
              key={isSearching ? `search-${searchQuery}` : selectedCategory ? `cat-${selectedCategory.name}` : 'all'}
              products={filteredProducts}
              title={selectedCategory ? selectedCategory.name : searchQuery ? `Search results for "${searchQuery}"` : 'All Products'}
              onProductClick={handleProductClick}
            />
          </main>

          <CartSidebar
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckout={handleCheckout}
          />

          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
          />

          <CheckoutModal
            isOpen={isCheckoutModalOpen}
            onClose={() => setIsCheckoutModalOpen(false)}
          />

          <ProductModal
            product={selectedProduct}
            isOpen={Boolean(selectedProduct)}
            onClose={handleCloseProductModal}
          />
        </motion.div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;


