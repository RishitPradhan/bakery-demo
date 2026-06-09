import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CakesListView from './components/CakesListView';
import CakeDetailView from './components/CakeDetailView';
import CartDrawer from './components/CartDrawer';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from './data';
import { Product, Review, CartItem, CustomCakeOrder } from './types';

export default function App() {
  // Navigation View Router
  const [currentView, setCurrentView] = useState<'home' | 'cakes' | 'cake-detail'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Core Data States (persisted inside memory state)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customOrders, setCustomOrders] = useState<CustomCakeOrder[]>([]);

  // UI state toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Cart operations
  const handleAddToCart = (newItem: Omit<CartItem, 'id'>) => {
    // Generate a matching config key to group identical weights/frostings
    const configId = `${newItem.product.id}-${newItem.weight.replace(/\s+/g, '')}-${newItem.frosting.replace(/\s+/g, '')}`;

    setCart((prevCart) => {
      const matchIndex = prevCart.findIndex((item) => item.id === configId);
      if (matchIndex > -1) {
        const nextCart = [...prevCart];
        nextCart[matchIndex] = {
          ...nextCart[matchIndex],
          quantity: nextCart[matchIndex].quantity + newItem.quantity,
        };
        return nextCart;
      } else {
        return [...prevCart, { ...newItem, id: configId }];
      }
    });

    // Auto trigger bag opening for user verification
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Dynamic Review Addition (inserts at the top of list)
  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'date' | 'initials'>) => {
    const initials = newReviewData.author
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const fullReviewResponse: Review = {
      id: `rev-dyn-${Date.now()}`,
      author: newReviewData.author,
      rating: newReviewData.rating,
      text: newReviewData.text,
      date: new Date().toISOString().split('T')[0],
      initials: initials || 'G',
    };

    setReviews((prevReviews) => [fullReviewResponse, ...prevReviews]);

    // Dynamically increment reviews count under active selected cake
    if (selectedProduct) {
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === selectedProduct.id
            ? { ...p, reviewsCount: p.reviewsCount + 1, rating: Number(((p.rating * p.reviewsCount + newReviewData.rating) / (p.reviewsCount + 1)).toFixed(1)) }
            : p
        )
      );
    }
  };

  // Custom cake Orders saving
  const handlePlaceCustomOrder = (order: CustomCakeOrder) => {
    setCustomOrders((prevOrders) => [...prevOrders, order]);
    console.log('Registered custom cake order:', order);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('cake-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOnSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory('All');
    setCurrentView('cakes');
  };

  // Listen to deep link hash routing (for custom layout scrolls)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#custom-design') {
        setCurrentView('home');
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-cream-bg font-sans overflow-x-hidden selection:bg-dusty-pink/60">
      
      {/* Dynamic Header */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        onSearch={handleOnSearch}
      />

      {/* Main Core Views Panel with motion sliders */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <HomeView
                products={products}
                reviews={reviews}
                onAddReview={handleAddReview}
                onSelectProduct={handleSelectProduct}
                setCurrentView={setCurrentView}
                setSelectedCategory={setSelectedCategory}
                onPlaceCustomOrder={handlePlaceCustomOrder}
              />
            </motion.div>
          )}

          {currentView === 'cakes' && (
            <motion.div
              key="cakes-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <CakesListView
                products={products}
                onSelectProduct={handleSelectProduct}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </motion.div>
          )}

          {currentView === 'cake-detail' && selectedProduct && (
            <motion.div
              key="cake-detail-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <CakeDetailView
                product={selectedProduct}
                onBack={() => setCurrentView('cakes')}
                onAddToCart={handleAddToCart}
                products={products}
                onSelectProduct={handleSelectProduct}
                reviews={reviews}
                onAddReview={handleAddReview}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Slide-out Shopping Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Global Newsletter & Contact Footer */}
      <Footer />
    </div>
  );
}
