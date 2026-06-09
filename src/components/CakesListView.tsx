import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid, List, Search, Star, Cake, ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';
import { Product } from '../types';

function ProductImageCarousel({ product }: { product: Product }) {
  const images = product.thumbnails && product.thumbnails.length > 0 ? product.thumbnails : [product.image];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-full group/carousel overflow-hidden">
      {/* Images container */}
      <div 
        className="flex w-full h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, idx) => (
          <div key={idx} className="w-full h-full shrink-0">
            <img
              src={img}
              alt={`${product.name} preview ${idx + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-dark-choco flex items-center justify-center shadow-md opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 z-20 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-dark-choco flex items-center justify-center shadow-md opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 z-20 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Bottom Indicator Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => handleDotClick(e, idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx 
                  ? 'bg-primary-brand w-4 shadow-xs' 
                  : 'bg-white/60 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Top Left Tags overlay */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
        {product.isBestSeller && (
          <span className="bg-primary-brand/90 backdrop-blur-md text-white font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            Best Seller
          </span>
        )}
        {product.isNew && (
          <span className="bg-[#ffe9e7]/95 backdrop-blur-md text-primary-brand border border-[#ffdad7] font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            New seasonal
          </span>
        )}
      </div>
    </div>
  );
}

interface CakesListViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export default function CakesListView({
  products,
  onSelectProduct,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}: CakesListViewProps) {
  // Filters & State
  const [selectedFlavor, setSelectedFlavor] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewLayout, setViewLayout] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Categories extraction
  const categories = ['All', 'Cakes', 'Desserts', 'Classic Cakes', 'Cupcakes', 'Macarons', 'Pastries', 'Celebration'];
  const flavors = ['All', 'Valrhona Chocolate', 'Madagascar Vanilla', 'Wild Strawberry', 'Salted Caramel', 'Lemon Poppyseed'];
  const occasions = ['All', 'Birthday', 'Wedding', 'Anniversary', 'Thank You'];

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query match
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.flavor.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      if (selectedCategory === 'Cakes') {
        result = result.filter(p => p.category === 'Classic Cakes' || p.category === 'Celebration');
      } else if (selectedCategory === 'Desserts') {
        result = result.filter(p => p.category === 'Cupcakes' || p.category === 'Pastries' || p.category === 'Macarons');
      } else {
        result = result.filter(p => p.category === selectedCategory);
      }
    }

    // Flavor filter
    if (selectedFlavor !== 'All') {
      result = result.filter(p => p.flavor === selectedFlavor);
    }

    // Occasion filter
    if (selectedOccasion !== 'All') {
      result = result.filter(p => p.occasion === selectedOccasion);
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedFlavor, selectedOccasion, sortBy]);

  // Reset pagination on filter change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedFlavor, selectedOccasion, sortBy, searchQuery]);

  // Pagination bounds calculation
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const hasActiveFilters = selectedCategory !== 'All' || selectedFlavor !== 'All' || selectedOccasion !== 'All' || searchQuery !== '';

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setSelectedFlavor('All');
    setSelectedOccasion('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-20 py-12">
      {/* Search catalogue header and taglines */}
      <div className="space-y-4 mb-12 text-center md:text-left">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-dark-choco tracking-tight">
          Browse the Confectionery
        </h1>
        <p className="font-sans text-choco-light/80 text-sm max-w-2xl leading-relaxed">
          From multi-tier buttercream wedding monuments to simple caramel cupcakes for quiet sunday afternoons, discover treats baked with absolute devotion.
        </p>
      </div>

      {/* Main Filter Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#ffe9e7]/30 border border-[#e0bec3]/30 rounded-3xl p-4 mb-8">
        {/* Search Input inline */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search specific flavors or sizes..."
            className="w-full bg-white border border-[#e0bec3]/30 rounded-full py-2.5 pl-10 pr-4 text-sm text-dark-choco placeholder-choco-light/60 outline-none focus:border-primary-brand"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-choco-light/60" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-rose-100 text-choco-light/60"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Toolbar parameters */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          {/* Quick Category filter button */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 bg-white border border-[#e0bec3]/30 px-4 py-2.5 rounded-full text-xs font-sans font-semibold text-dark-choco hover:text-primary-brand cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-primary-brand" />
            <span>Refine Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-primary-brand" />
            )}
          </button>

          {/* Sort Selection dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#e0bec3]/30 px-4 py-2.5 rounded-full text-xs font-sans font-semibold text-dark-choco outline-none focus:border-primary-brand"
            >
              <option value="featured">Sort Option: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Patron Rating</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>

          {/* Grid vs List layout buttons */}
          <div className="hidden sm:flex items-center border border-[#e0bec3]/30 rounded-full p-1 bg-white shrink-0">
            <button
              onClick={() => setViewLayout('grid')}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewLayout === 'grid' ? 'bg-[#ffe9e7] text-primary-brand' : 'text-[#e0bec3] hover:text-primary-brand'
              }`}
              aria-label="Grid layout"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewLayout('list')}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewLayout === 'list' ? 'bg-[#ffe9e7] text-primary-brand' : 'text-[#e0bec3] hover:text-primary-brand'
              }`}
              aria-label="List layout"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active filters feedback list */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2.5 mb-8 text-xs font-sans">
          <span className="text-choco-light/60 font-semibold uppercase tracking-wider">Active filters:</span>
          {selectedCategory !== 'All' && (
            <span className="bg-[#ffe9e7] text-primary-brand font-medium px-3 py-1 rounded-full flex items-center gap-1">
              <span>Category: {selectedCategory}</span>
              <button onClick={() => setSelectedCategory('All')} className="hover:text-[#90113f]"><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedFlavor !== 'All' && (
            <span className="bg-[#ffe9e7] text-primary-brand font-medium px-3 py-1 rounded-full flex items-center gap-1">
              <span>Flavor: {selectedFlavor}</span>
              <button onClick={() => setSelectedFlavor('All')} className="hover:text-[#90113f]"><X className="w-3 h-3" /></button>
            </span>
          )}
          {selectedOccasion !== 'All' && (
            <span className="bg-[#ffe9e7] text-primary-brand font-medium px-3 py-1 rounded-full flex items-center gap-1">
              <span>Occasion: {selectedOccasion}</span>
              <button onClick={() => setSelectedOccasion('All')} className="hover:text-[#90113f]"><X className="w-3 h-3" /></button>
            </span>
          )}
          {searchQuery !== '' && (
            <span className="bg-[#ffe9e7] text-primary-brand font-medium px-3 py-1 rounded-full flex items-center gap-1">
              <span>Search: "{searchQuery}"</span>
              <button onClick={() => setSearchQuery('')} className="hover:text-[#90113f]"><X className="w-3 h-3" /></button>
            </span>
          )}
          <button
            onClick={clearAllFilters}
            className="text-primary-brand hover:text-primary-brand-hover underline font-semibold ml-2 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Secondary filter selectors for desktop view */}
      <div className="hidden md:flex items-center gap-4 mb-8 bg-cream-bg py-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-sans font-bold text-dark-choco uppercase tracking-widest mr-2">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-150 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary-brand text-white'
                  : 'bg-white border border-[#e0bec3]/30 text-choco-light hover:border-primary-brand hover:text-primary-brand'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main product listings flow */}
      {paginatedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-[#e0bec3]/20 space-y-4">
          <div className="p-4 bg-blush-container text-primary-brand rounded-full w-fit mx-auto">
            <Cake className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-dark-choco">No delicacies matched your search</h3>
          <p className="font-sans text-choco-light/80 text-sm max-w-sm mx-auto">
            Try loosening your filters, removing search terms, or clicking the button below to view the original menu.
          </p>
          <button
            onClick={clearAllFilters}
            className="bg-primary-brand hover:bg-primary-brand-hover text-white px-5 py-2 rounded-full font-sans font-semibold text-xs cursor-pointer transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {viewLayout === 'grid' ? (
            /* Grid Presentation */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="bg-white rounded-[32px] border border-[#e0bec3]/20 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col group"
                >
                  {/* Image container header */}
                  <div className="relative aspect-[4/3] bg-[#fff8f7] overflow-hidden">
                    <ProductImageCarousel product={product} />
                  </div>

                  {/* Body textual context */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-serif text-lg font-bold text-dark-choco group-hover:text-primary-brand transition-colors">
                          {product.name}
                        </h3>
                        <span className="font-sans font-bold text-lg text-primary-brand">
                          ₹{product.price}
                        </span>
                      </div>
                      <p className="font-sans text-choco-light/80 text-xs leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#e0bec3]/20">
                      <span className="font-mono text-[10px] text-choco-light/60 uppercase tracking-wider">
                        {product.flavor}
                      </span>
                      <div className="flex items-center gap-1.5 bg-[#fff0ef] px-2.5 py-1 rounded-full font-sans text-xs font-bold text-[#b01c52]">
                        <Star className="w-3.5 h-3.5 fill-rose-300 text-rose-300 shrink-0" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List / Spread Presentation */
            <div className="space-y-6">
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="bg-white rounded-[32px] border border-[#e0bec3]/20 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col sm:flex-row group"
                >
                  {/* Left profile image */}
                  <div className="sm:w-72 relative aspect-[4/3] sm:aspect-square shrink-0 bg-cream-bg overflow-hidden">
                    <ProductImageCarousel product={product} />
                  </div>

                  {/* Right side parameters */}
                  <div className="p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <span className="bg-[#ffdad7] text-primary-brand font-sans font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                          {product.category}
                        </span>
                        <span className="font-sans font-bold text-xl text-primary-brand">
                          ₹{product.price}
                        </span>
                      </div>
                      
                      <h3 className="font-serif text-2xl font-bold text-dark-choco group-hover:text-primary-brand transition-colors">
                        {product.name}
                      </h3>
                      
                      <p className="font-sans text-choco-light/85 text-xs leading-relaxed max-w-2xl line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#e0bec3]/20">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#6a6064] uppercase font-medium">Flavor: {product.flavor}</span>
                        <span className="text-[#e0bec3] hidden sm:inline">|</span>
                        <span className="font-sans text-xs text-[#6a6064] hidden sm:inline">Perfect for: {product.occasion}s</span>
                      </div>
                      
                      <div className="flex items-center gap-1 bg-[#fff0ef] px-3 py-1.5 rounded-full font-sans text-xs font-bold text-[#b01c52]">
                        <Star className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Simple pagination block controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-16 font-sans">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="p-2.5 rounded-full bg-white border border-[#e0bec3]/30 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#fff0ef] transition-colors cursor-pointer text-[#b01c52]"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <span className="text-sm font-semibold text-dark-choco">
                Page <strong className="text-primary-brand">{currentPage}</strong> of <strong>{totalPages}</strong>
              </span>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="p-2.5 rounded-full bg-white border border-[#e0bec3]/30 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#fff0ef] transition-colors cursor-pointer text-[#b01c52]"
                aria-label="Next page"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </>
      )}

      {/* Slide-out Refining mobile filter modal overlay */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-dark-choco/40 backdrop-blur-sm flex justify-end animate-fadeIn">
          <div className="bg-cream-bg w-full max-w-sm p-6 overflow-y-auto flex flex-col justify-between border-l border-[#e0bec3]/30 h-full">
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#e0bec3]/20 pb-4">
                <span className="font-serif text-xl font-bold text-dark-choco flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-primary-brand" />
                  <span>Refine Catalog</span>
                </span>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 rounded-full text-choco-light hover:bg-[#ffe2df] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categorical sidebar parameters */}
              <div className="space-y-6">
                {/* Category Option group */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-sans font-bold uppercase tracking-wider text-choco-light/60">
                    Category:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs font-sans font-medium px-3.5 py-1.5 rounded-full cursor-pointer ${
                          selectedCategory === cat ? 'bg-primary-brand text-white' : 'bg-white border border-[#e0bec3]/40 text-choco-light'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Flavor Option group */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-sans font-bold uppercase tracking-wider text-choco-light/60">
                    Flavor Accent:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {flavors.map((flv) => (
                      <button
                        key={flv}
                        onClick={() => setSelectedFlavor(flv)}
                        className={`text-xs font-sans font-medium px-3.5 py-1.5 rounded-full cursor-pointer ${
                          selectedFlavor === flv ? 'bg-primary-brand text-white' : 'bg-white border border-[#e0bec3]/40 text-choco-light'
                        }`}
                      >
                        {flv}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Occasion Option group */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-sans font-bold uppercase tracking-wider text-choco-light/60">
                    Occasion Specialty:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {occasions.map((occ) => (
                      <button
                        key={occ}
                        onClick={() => setSelectedOccasion(occ)}
                        className={`text-xs font-sans font-medium px-3.5 py-1.5 rounded-full cursor-pointer ${
                          selectedOccasion === occ ? 'bg-primary-brand text-white' : 'bg-white border border-[#e0bec3]/40 text-choco-light'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#e0bec3]/20 mt-8">
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedFlavor('All');
                  setSelectedOccasion('All');
                }}
                className="w-full bg-white hover:bg-rose-50 text-[#b01c52] border border-[#e0bec3] font-sans font-bold py-3 rounded-full text-center text-xs block cursor-pointer transition-colors"
              >
                Reset All filters
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full bg-primary-brand hover:bg-primary-brand-hover text-white font-sans font-bold py-3 rounded-full text-center text-xs block cursor-pointer"
              >
                Apply Criteria ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
