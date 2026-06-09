import React, { useState, useMemo } from 'react';
import { Star, ArrowLeft, Calendar, Cake, Check, ShoppingBag, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, Review, CartItem } from '../types';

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
    </div>
  );
}

interface CakeDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'initials'>) => void;
}

export default function CakeDetailView({
  product,
  onBack,
  onAddToCart,
  products,
  onSelectProduct,
  reviews,
  onAddReview,
}: CakeDetailViewProps) {
  // Gallery active picture state
  const [activeImage, setActiveImage] = useState(product.image);

  // Customize Option States
  const [selectedWeight, setSelectedWeight] = useState('8-inch Medium (Serves 12)');
  const [selectedFrosting, setSelectedFrosting] = useState('Bourbon Buttercream');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    // Default date to 3 days in advance
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toISOString().split('T')[0];
  });
  const [quantity, setQuantity] = useState(1);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);

  // Review Submittal States
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewAddedMsg, setReviewAddedMsg] = useState(false);

  // Adjust active image if product changes
  React.useEffect(() => {
    setActiveImage(product.image);
    // Reset configurations to default
    setSelectedWeight('8-inch Medium (Serves 12)');
    setSelectedFrosting('Bourbon Buttercream');
    setQuantity(1);
  }, [product]);

  // Price modifier depending on weight choosing
  const finalPrice = useMemo(() => {
    let base = product.price;
    if (selectedWeight.startsWith('6-inch')) {
      base = Math.max(product.price - 80, 45); // discount for small
    } else if (selectedWeight.startsWith('10-inch')) {
      base = product.price + 180; // surcharge for large
    } else if (selectedWeight.startsWith('Bespoke')) {
      base = product.price + 450;
    }
    return base * quantity;
  }, [product, selectedWeight, quantity]);

  // Filter relevant reviews or generate mock dynamic ones for this cake
  const cakeReviews = useMemo(() => {
    // Seed reviews based on cake ID or default
    return reviews.filter(r => r.id.startsWith('rev') || r.id.includes(product.id));
  }, [reviews, product]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;

    onAddReview({
      author: reviewName,
      rating: reviewRating,
      text: reviewText,
    });

    setReviewName('');
    setReviewRating(5);
    setReviewText('');
    setReviewAddedMsg(true);
    setTimeout(() => setReviewAddedMsg(false), 5000);
  };

  const handleAddToCartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      product,
      quantity,
      weight: selectedWeight,
      frosting: selectedFrosting,
      deliveryDate,
    });

    setIsAddedFeedback(true);
    setTimeout(() => setIsAddedFeedback(false), 3000);
  };

  // Recommended related cakes
  const relatedCakes = useMemo(() => {
    return products
      .filter(p => p.id !== product.id && (p.category === product.category || p.flavor === product.flavor))
      .slice(0, 3);
  }, [products, product]);

  const optionsWeight = [
    '6-inch Small (Serves 6)',
    '8-inch Medium (Serves 12)',
    '10-inch Large (Serves 20)',
    'Bespoke Tiered (Party configuration)'
  ];

  const optionsFrosting = [
    'Bourbon Buttercream',
    'Velvet Cream Cheese',
    'Organic Chocolate Ganache'
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-20 py-12 space-y-24">
      {/* Back button link row */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2.5 font-sans font-bold text-sm text-primary-brand hover:-translate-x-1 transition-transform cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 text-primary-brand" />
          <span>Back to Catalogue</span>
        </button>
      </div>

      {/* Main product gallery and customization panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Side: Photo Gallery Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="aspect-[4/3] rounded-[32px] overflow-hidden bg-white border border-[#e0bec3]/30 shadow-sm relative">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Thumbnails row */}
          {product.thumbnails && product.thumbnails.length > 1 && (
            <div className="flex items-center gap-4">
              {product.thumbnails.map((thumbUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(thumbUrl)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 bg-white transition-all cursor-pointer ${
                    activeImage === thumbUrl ? 'border-[#b01c52] scale-105 shadow-md' : 'border-[#e0bec3]/30 hover:border-[#b01c52]/60'
                  }`}
                >
                  <img src={thumbUrl} alt="Thumbnail view" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Details & Customization Workbook Form */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          
          {/* Metadata Titles */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5 items-center">
              <span className="bg-[#ffdad7] text-primary-brand font-sans font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
                {product.category}
              </span>
              <span className="bg-[#ffe9e7] text-primary-brand/80 border border-[#ffdad7] font-sans text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                {product.flavor}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-dark-choco tracking-tight">
              {product.name}
            </h1>

            {/* Ratings and dynamic triggers */}
            <div className="flex items-center gap-3 font-sans">
              <div className="flex items-center gap-1 bg-[#fff0ef] px-2.1 py-1 rounded-full text-xs font-bold text-[#b01c52]">
                <Star className="w-4 h-4 fill-rose-400 text-rose-400 shrink-0" />
                <span>{product.rating} / 5.0</span>
              </div>
              <span className="text-choco-light/60 text-xs">Based on {product.reviewsCount} verified guest orders</span>
            </div>

            <p className="font-sans text-[#584045] text-sm leading-relaxed pt-2">
              {product.description}
            </p>
          </div>

          {/* Interactive customization selectors form */}
          <form onSubmit={handleAddToCartSubmit} className="space-y-6 pt-4 border-t border-[#e0bec3]/30">
            
            {/* Choose Weight Grid choice */}
            <div className="space-y-2.5">
              <span className="block text-xs font-sans font-bold text-dark-choco uppercase tracking-widest">
                Configure size & servings:
              </span>
              <div className="grid grid-cols-2 gap-3">
                {optionsWeight.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedWeight(opt)}
                    className={`flex flex-col items-start p-3 rounded-2xl border text-left transition-all text-xs font-sans cursor-pointer ${
                      selectedWeight === opt
                        ? 'border-[#b01c52] bg-[#fff0ef] text-[#b01c52] shadow-sm font-semibold'
                        : 'border-[#e0bec3]/40 bg-white text-choco-light hover:border-[#b01c52]/40'
                    }`}
                  >
                    <span>{opt}</span>
                    <span className="text-[10px] text-choco-light/60 mt-0.5">
                      {opt.startsWith('6-inch') ? 'Base price -₹80' : opt.startsWith('10-inch') ? '+₹180 added' : opt.startsWith('Bespoke') ? '+₹450 added' : 'Standard Price'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Choose Frosting choice list */}
            <div className="space-y-2.5">
              <span className="block text-xs font-sans font-bold text-dark-choco uppercase tracking-widest">
                Choose Frosting layer:
              </span>
              <div className="flex flex-wrap gap-2">
                {optionsFrosting.map((fst) => (
                  <button
                    key={fst}
                    type="button"
                    onClick={() => setSelectedFrosting(fst)}
                    className={`px-4 py-2 rounded-xl border text-xs font-sans cursor-pointer transition-all ${
                      selectedFrosting === fst
                        ? 'border-primary-brand bg-primary-brand text-white font-bold'
                        : 'border-[#e0bec3]/40 bg-white text-[#584045] hover:border-primary-brand/40'
                    }`}
                  >
                    {fst}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {/* Deliver window */}
              <div className="space-y-2.5">
                <span className="block text-xs font-sans font-bold text-dark-choco uppercase tracking-widest">
                  Target Feast Date:
                </span>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-[#fff0ef]/50 border border-[#e0bec3] rounded-2xl py-3 pl-10 pr-4 text-dark-choco font-sans text-xs outline-none focus:border-[#b01c52]"
                  />
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b01c52]/70" />
                </div>
              </div>

              {/* Quantity selector */}
              <div className="space-y-2.5">
                <span className="block text-xs font-sans font-bold text-dark-choco uppercase tracking-widest">
                  Quantity:
                </span>
                <div className="flex items-center border border-[#e0bec3] rounded-2xl bg-white overflow-hidden w-fit h-[46px]">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 font-bold font-sans text-lg text-choco-light hover:bg-[#ffe9e7]/50 cursor-pointer h-full"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-bold font-sans text-sm text-dark-choco">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 font-bold font-sans text-lg text-choco-light hover:bg-[#ffe9e7]/50 cursor-pointer h-full"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Total pricing and Add to Basket trigger */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-[#e0bec3]/30">
              <div className="text-center sm:text-left">
                <span className="text-xs text-choco-light/60 uppercase font-sans font-bold tracking-wider">Subtotal:</span>
                <p className="font-serif text-3xl font-extrabold text-[#b01c52]">₹{finalPrice.toFixed(2)}</p>
              </div>

              <div className="w-full sm:w-auto flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#b01c52] hover:bg-[#90113f] text-white px-8 py-4 rounded-full font-serif font-bold text-[16px] transition-all transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Reserve Design Basket</span>
                </button>
                {isAddedFeedback && (
                  <p className="text-emerald-500 font-sans text-xs text-center font-semibold animate-pulse">
                    ✓ Basket Updated successfully!
                  </p>
                )}
              </div>
            </div>

          </form>

        </div>
      </section>

      {/* Reviews Breakdown and List specifics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 pt-12 border-t border-[#e0bec3]/30">
        
        {/* Left Side: star representation and leaving feedback */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold text-dark-choco tracking-tight">Cake Reviews</h2>
            <p className="font-sans text-choco-light/80 text-xs">
              Every single review represents an actual catering event carried out by CherryOnTop.
            </p>
          </div>

          {/* Simple star bar metric decoration */}
          <div className="bg-[#ffe9e7]/30 border border-[#e0bec3]/20 rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans text-choco-light font-semibold">5 Stars Rating</span>
              <div className="w-48 h-2.5 bg-[#e0bec3]/20 rounded-full overflow-hidden shrink-0 mx-2">
                <div className="bg-rose-400 h-full rounded-full" style={{ width: '92%' }} />
              </div>
              <span className="text-xs font-sans text-choco-light/75">92%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans text-choco-light font-semibold">4 Stars Rating</span>
              <div className="w-48 h-2.5 bg-[#e0bec3]/20 rounded-full overflow-hidden shrink-0 mx-2">
                <div className="bg-rose-400 h-full rounded-full" style={{ width: '8%' }} />
              </div>
              <span className="text-xs font-sans text-choco-light/75">8%</span>
            </div>
          </div>

          {/* Detailed leave review form */}
          <div className="bg-white border border-[#e0bec3]/30 rounded-2xl p-6 space-y-4">
            <h4 className="font-serif text-lg font-bold text-dark-choco">Leave cake feedback</h4>
            
            {reviewAddedMsg ? (
              <p className="text-emerald-600 font-sans text-xs font-semibold animate-pulse py-4">
                ✓ Thank you for sharing your slice! We have committed your note to the guestbook.
              </p>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full bg-[#ffe9e7]/10 border border-[#e0bec3]/30 rounded-xl py-2 px-3 text-xs outline-outline-rose text-dark-choco"
                />

                <div className="flex items-center gap-1.5 bg-[#ffe9e7]/20 w-fit p-1.5 rounded-xl">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setReviewRating(val)}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          val <= reviewRating ? 'fill-rose-400 text-rose-400' : 'text-[#e0bec3]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <textarea
                  required
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Review this cake's specific moisture, icing consistency, flavor profile, and visual appeal..."
                  className="w-full bg-[#ffe9e7]/10 border border-[#e0bec3]/30 rounded-xl p-3 text-xs outline-outline-rose text-dark-choco"
                />

                <button
                  type="submit"
                  className="w-full bg-[#b01c52] hover:bg-[#90113f] text-white font-sans font-bold text-[11px] uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  Publish Cake Review
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Side: reviews feeds scrolling list */}
        <div className="lg:col-span-7 space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {cakeReviews.length === 0 ? (
            <p className="text-xs text-choco-light/60 font-sans italic py-8 text-center bg-white border border-[#e0bec3]/25 rounded-2xl">
              No reviews left yet for {product.name}. Be the first to leave a feedback note above!
            </p>
          ) : (
            cakeReviews.map((rev) => (
              <div key={rev.id} className="bg-white border border-[#e0bec3]/20 rounded-2xl p-6 space-y-3 shadow-inner">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#ffe9e7] text-primary-brand font-serif font-bold text-xs flex items-center justify-center shrink-0">
                      {rev.initials || rev.author.substring(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <h4 className="font-sans text-xs font-bold text-dark-choco">{rev.author}</h4>
                      <p className="font-sans text-[10px] text-choco-light/50">{rev.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-[#fff0ef] px-2 py-0.5 rounded-full text-[11px] font-sans font-medium text-[#b01c52]">
                    <Star className="w-3 h-3 fill-rose-300 text-rose-300" />
                    <span>{rev.rating}.0</span>
                  </div>
                </div>

                <p className="font-sans text-choco-light text-[11px] sm:text-xs leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>
            ))
          )}
        </div>

      </section>

      {/* Recommended related delicacies */}
      {relatedCakes.length > 0 && (
        <section className="space-y-8 pt-12 border-t border-[#e0bec3]/30">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-dark-choco tracking-tight">
              Similar Sweet Recommendations
            </h2>
            <p className="font-sans text-choco-light/75 text-xs">
              Handpicked from our culinary line-up based on corresponding categories and flavoring notes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedCakes.map((rc) => (
              <div
                key={rc.id}
                onClick={() => {
                  onSelectProduct(rc);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white rounded-3xl border border-[#e0bec3]/20 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col group"
              >
                <div className="aspect-[4/3] bg-cream-bg overflow-hidden relative">
                  <ProductImageCarousel product={rc} />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-serif font-bold text-dark-choco group-hover:text-primary-brand transition-colors text-sm truncate max-w-[180px]">
                      {rc.name}
                    </h4>
                    <span className="font-sans font-semibold text-primary-brand text-sm">₹{rc.price}</span>
                  </div>
                  <p className="font-mono text-[9px] text-[#eadce1] text-[#6a6064] uppercase font-bold">{rc.flavor}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
