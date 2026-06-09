import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, Landmark, Cake } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  currentView: 'home' | 'cakes' | 'cake-detail';
  setCurrentView: (view: 'home' | 'cakes' | 'cake-detail') => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  onSearch: (query: string) => void;
}

export default function Navbar({
  currentView,
  setCurrentView,
  selectedCategory,
  setSelectedCategory,
  cart,
  setIsCartOpen,
  onSearch,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchOpen(false);
    setCurrentView('cakes'); // Redirect to search results in listing
  };

  const menuItems = [
    { label: 'Home', view: 'home' as const, category: 'All' },
    { label: 'Cakes', view: 'cakes' as const, category: 'Cakes' },
    { label: 'Desserts', view: 'cakes' as const, category: 'Desserts' },
    { label: 'Custom Orders', view: 'home' as const, hash: '#custom-design', category: 'All' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-cream-bg/80 backdrop-blur-xl border-b border-[#e0bec3]/30 transition-all duration-300 ease-in-out">
        <nav className="flex justify-between items-center w-full px-5 md:px-20 py-4 max-w-7xl mx-auto h-20">
          {/* Logo */}
          <button
            onClick={() => {
              setCurrentView('home');
              setSelectedCategory('All');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 cursor-pointer group text-left"
          >
            <span className="font-serif text-3xl font-bold tracking-tight text-primary-brand transition-all duration-300 group-hover:scale-105">
              CherryOnTop
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {menuItems.map((item) => {
              let isActive = false;
              if (item.hash) {
                isActive = currentView === item.view && window.location.hash === item.hash;
              } else if (item.label === 'Home') {
                isActive = currentView === 'home' && !window.location.hash;
              } else {
                isActive = currentView === item.view && selectedCategory === item.category;
              }
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setCurrentView(item.view);
                    setSelectedCategory(item.category);
                    if (item.hash) {
                      setTimeout(() => {
                        const el = document.querySelector(item.hash!);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    } else {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`relative py-1 font-sans font-medium text-[16px] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-primary-brand border-b-2 border-primary-brand'
                      : 'text-choco-light hover:text-primary-brand hover:scale-105'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-5">
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-choco-light hover:text-primary-brand transition-colors cursor-pointer rounded-full hover:bg-dusty-pink/10"
              aria-label="Open search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-choco-light hover:text-primary-brand transition-colors cursor-pointer rounded-full hover:bg-dusty-pink/10"
              aria-label="Show cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-brand text-white font-sans font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Quick Checkout CTA */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="hidden lg:flex bg-primary-brand text-white font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-primary-brand-hover hover:scale-105 transition-all duration-200 shadow-md shadow-primary-brand/10 cursor-pointer"
            >
              Order Now
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-choco-light hover:text-primary-brand transition-all cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Bar Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-cream-bg border-b border-[#e0bec3]/30 px-5 py-4 space-y-3 animate-fadeIn">
            {menuItems.map((item) => {
              let isActive = false;
              if (item.hash) {
                isActive = currentView === item.view && window.location.hash === item.hash;
              } else if (item.label === 'Home') {
                isActive = currentView === 'home' && !window.location.hash;
              } else {
                isActive = currentView === item.view && selectedCategory === item.category;
              }
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setCurrentView(item.view);
                    setSelectedCategory(item.category);
                    setIsMobileMenuOpen(false);
                    if (item.hash) {
                      setTimeout(() => {
                        const el = document.querySelector(item.hash!);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    } else {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`block w-full text-left py-2 font-sans font-medium text-lg ${
                    isActive ? 'text-primary-brand font-bold' : 'text-choco-light'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="w-full bg-primary-brand text-white font-sans font-bold py-3 rounded-full text-center block mt-4"
            >
              Order Now ({cartItemsCount})
            </button>
          </div>
        )}
      </header>

      {/* Floating Modern Search Box Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-dark-choco/40 backdrop-blur-md flex items-start justify-center pt-24 px-4 animate-fadeIn">
          <div className="bg-cream-bg rounded-3xl w-full max-w-2xl p-6 shadow-2xl border border-[#e0bec3]/30">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-xl font-bold text-dark-choco">Search boutique treats</h3>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1 rounded-full text-choco-light hover:bg-[#ffe2df] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search flavors, cupcakes, wedding cakes..."
                className="w-full bg-[#fff0ef] border border-[#e0bec3] rounded-2xl py-4 pl-12 pr-4 text-dark-choco placeholder-choco-light/60 outline-none focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all font-sans text-lg"
                autoFocus
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-choco-light w-5 h-5" />
            </form>
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider text-choco-light/60">
                Popular searches:
              </span>
              {['Midnight Velvet', 'Confetti Joy', 'Strawberry', 'Chocolate', 'Pecan'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag);
                    onSearch(tag);
                    setIsSearchOpen(false);
                    setCurrentView('cakes');
                  }}
                  className="bg-[#ffe9e7] hover:bg-primary-fixed hover:text-on-primary-fixed text-primary-brand text-xs font-sans font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
