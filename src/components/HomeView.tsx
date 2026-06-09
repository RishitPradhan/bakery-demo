import React, { useState, useRef } from 'react';
import { Star, ArrowRight, Upload, Calendar, Sparkles, Check, Heart, Mail, MapPin, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, Review, CustomCakeOrder } from '../types';
import { INSTAGRAM_PHOTOS } from '../data';

function BestsellerCarousel({ product }: { product: Product }) {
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
              className="w-full h-full object-cover transition-transform duration-[6s] group-hover:scale-105"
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

      {/* Best Seller Tag */}
      <span className="absolute top-4 left-4 bg-primary-brand/95 backdrop-blur-md text-white font-sans text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm z-10 pointer-events-none">
        Best Seller
      </span>

      {/* Hover action overlay */}
      <div className="absolute inset-0 bg-dark-choco/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 pointer-events-none">
        <span className="bg-white/95 backdrop-blur-md text-dark-choco font-sans text-xs font-bold px-5 py-2.5 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          Customize Order
        </span>
      </div>
    </div>
  );
}

interface HomeViewProps {
  products: Product[];
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'initials'>) => void;
  onSelectProduct: (product: Product) => void;
  setCurrentView: (view: 'home' | 'cakes' | 'cake-detail') => void;
  setSelectedCategory?: (cat: string) => void;
  onPlaceCustomOrder: (order: CustomCakeOrder) => void;
}

export default function HomeView({
  products,
  reviews,
  onAddReview,
  onSelectProduct,
  setCurrentView,
  setSelectedCategory,
  onPlaceCustomOrder,
}: HomeViewProps) {
  // Best sellers selection
  const bestSellers = products.filter(p => p.isBestSeller);

  // Home Page Product Carousel States
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  React.useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };
    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  const maxSlide = Math.max(0, products.length - visibleCards);

  React.useEffect(() => {
    if (products.length <= visibleCards) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [maxSlide, products.length, visibleCards]);

  const nextProductSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  const prevProductSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));
  };

  // Review Form States
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitSuccess, setReviewSubmitSuccess] = useState(false);

  // Custom cake Order States
  const [flavor, setFlavor] = useState('Valrhona Chocolate');
  const [size, setSize] = useState('8" Medium (Serves 12)');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedImageName, setUploadedImageName] = useState('');
  const [uploadedImageData, setUploadedImageData] = useState('');
  const [customOrderSuccess, setCustomOrderSuccess] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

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
    setReviewSubmitSuccess(true);
    setTimeout(() => setReviewSubmitSuccess(false), 5000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageName(file.name);
        setUploadedImageData(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageName(file.name);
        setUploadedImageData(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryDate) {
      alert('Please specify an expected delivery window.');
      return;
    }

    const orderId = `COT-DSGN-${Math.floor(100000 + Math.random() * 900000)}`;
    
    onPlaceCustomOrder({
      id: orderId,
      flavor,
      size,
      deliveryDate,
      referenceImageName: uploadedImageName || undefined,
      referenceImageData: uploadedImageData || undefined,
      notes: notes || undefined
    });

    setCreatedOrderId(orderId);
    setCustomOrderSuccess(true);
    setNotes('');
    setUploadedImageName('');
    setUploadedImageData('');
  };

  const philosophy = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Artisanal Baking",
      desc: "Every design is customized by hand. We limit our daily studio bookings to maintain uncompromising focus on your orders."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Organic Masterpieces",
      desc: "Made exclusively with organic flours, free-range dairy, Madagascar Bourbon vanilla, and Valrhona French single-origin cocoa."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Chilled Express Carry",
      desc: "Orders travel in climate-regulated, sanitized delivery vans to protect sensitive toppings so they arrive crisp, cool, and whole."
    }
  ];

  return (
    <div className="space-y-28">
      {/* Dynamic Hero Section */}
      <section className="relative min-h-[90vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffe9e7] via-[#fff8f7] to-[#ffe2df] px-5 sm:px-10 py-16 border-b border-[#e0bec3]/20">
        {/* Background decorative blurry circles for modern depth */}
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#ffdad7]/60 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#ffb1c1]/20 blur-[100px] pointer-events-none" />

        {/* Content Container */}
        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
          
          {/* Left Column: Elegant Editorial Brand Copy */}
          <div className="lg:col-span-6 space-y-8 text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-[#ffdad7] border border-[#ffb1c1]/35 px-4 py-1.5 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-primary-brand" />
              <span className="font-mono text-xs uppercase tracking-widest text-primary-brand font-bold">Crafting Cake Couture</span>
            </div>
            
            <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05] text-dark-choco">
              Unveiling Artistry, <br />
              <span className="text-primary-brand italic font-semibold">Piece by Piece.</span>
            </h1>
            
            <p className="font-sans text-choco-light/95 text-lg sm:text-xl max-w-xl leading-relaxed">
              Welcome to <span className="font-bold text-dark-choco">CherryOnTop</span>. No premixes, no short-cuts. We bake luxurious cakes, custom pastries, and delicate macarons in our solar-powered metropolitan ovens.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => {
                  setCurrentView('cakes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-primary-brand hover:bg-primary-brand-hover text-white text-base font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg shadow-primary-brand/20 text-center"
              >
                Explore Our Collection
              </button>
              <a
                href="#custom-design"
                className="w-full sm:w-auto bg-white hover:bg-[#ffe9e7]/30 border border-[#e0bec3]/60 text-dark-choco text-base font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 text-center shadow-sm"
              >
                Order Custom Design
              </a>
            </div>

            {/* Small Trust Metrics */}
            <div className="flex items-center gap-6 pt-6 border-t border-[#e0bec3]/20">
              <div>
                <span className="block font-serif text-2xl font-bold text-dark-choco">10k+</span>
                <span className="text-xs text-choco-light/60">Celebrations Sweetened</span>
              </div>
              <div className="w-px h-8 bg-[#e0bec3]/30" />
              <div>
                <span className="block font-serif text-2xl font-bold text-dark-choco">4.9★</span>
                <span className="text-xs text-choco-light/60">500+ Guest Reviews</span>
              </div>
              <div className="w-px h-8 bg-[#e0bec3]/30" />
              <div>
                <span className="block font-serif text-2xl font-bold text-dark-choco">100%</span>
                <span className="text-xs text-choco-light/60">Organic Ingredients</span>
              </div>
            </div>
          </div>

          {/* Right Column: Stunning Premium Hero Cake Image Showcase */}
          <div className="lg:col-span-6 relative flex justify-center items-center order-1 lg:order-2">
            {/* Soft decorative background panel for the image */}
            <div className="absolute w-[80%] h-[80%] rounded-[48px] bg-gradient-to-tr from-[#ffe2df] to-white/40 border border-[#e0bec3]/20 -rotate-3 transform -z-10 shadow-inner" />
            
            {/* The Main Hero Cake Frame */}
            <div className="relative w-full max-w-md aspect-[4/5] sm:aspect-square md:aspect-[4/5] rounded-[40px] overflow-hidden bg-white border border-[#e0bec3]/40 shadow-2xl transition-all duration-500 hover:scale-[1.01] group">
              <img
                src="/hero-cake.png"
                alt="CherryOnTop Premium Cake Showcase"
                className="w-full h-full object-cover transition-transform duration-[8s] group-hover:scale-105"
              />
              
              {/* Overlapping premium badge in corner */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md border border-[#e0bec3]/40 p-3.5 rounded-3xl shadow-lg flex items-center gap-3 transition-transform duration-300 hover:scale-105">
                <div className="p-2 bg-[#fff0ef] rounded-2xl text-primary-brand">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-choco-light/60">Signature Couture</span>
                  <span className="block font-serif text-xs font-bold text-dark-choco">Cherry Gold Tier Cake</span>
                </div>
              </div>

              {/* Lower Overlay Chef's Note bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/60 to-transparent p-6 pt-12 text-white">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#ffb1c1] block mb-1">CHEF CAROLINE'S SELECTION</span>
                <p className="font-sans text-xs text-[#ffe9e7]/90 leading-relaxed font-medium">
                  "Each cherry is picked at dawn and placed by hand on our delicate Bourbon Buttercream layers."
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Philosophy Bento & Service Pillars */}
      <section className="max-w-7xl mx-auto px-5 md:px-20" id="about-philosophy">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-primary-brand font-bold">Uncompromising Quality</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-choco tracking-tight">
            Our Patisserie Philosophy
          </h2>
          <div className="w-16 h-1 bg-primary-brand mx-auto rounded-full mt-2" />
          <p className="font-sans text-choco-light/85 text-base leading-relaxed pt-2">
            We believe that extraordinary flavor demands exquisite process. For over a decade, we have honed local recipes with traditional techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {philosophy.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#e0bec3]/35 rounded-[32px] p-8 md:p-10 shadow-sm hover:border-[#b01c52]/30 hover:shadow-md transition-all duration-300 flex flex-col items-start space-y-6 group"
            >
              <div className="p-4 bg-[#fff0ef] rounded-[20px] text-primary-brand transition-transform duration-300 group-hover:scale-105">
                {pillar.icon}
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-dark-choco">{pillar.title}</h3>
                <p className="font-sans text-choco-light/85 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Visual Grid Showcase */}
      <section className="max-w-7xl mx-auto px-5 md:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-primary-brand font-bold">Fresh Daily</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-choco tracking-tight">
              Best Sellers from the Oven
            </h2>
            <p className="font-sans text-choco-light/85 max-w-lg text-sm mt-2">
              Our community favorites, ready to spice up your celebrations. These staples sell out quickly in our brick-and-mortar cafe.
            </p>
          </div>
          
          <div className="flex items-center gap-6 self-start md:self-end">
            <button
              onClick={() => {
                setSelectedCategory?.('All');
                setCurrentView('cakes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-primary-brand font-sans font-bold hover:gap-3 transition-all cursor-pointer group"
            >
              <span>See entire catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Carousel navigation chevrons with spacing between them */}
            {products.length > visibleCards && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevProductSlide}
                  className="w-11 h-11 rounded-full bg-white border border-[#e0bec3]/30 hover:border-primary-brand text-dark-choco flex items-center justify-center shadow-md hover:bg-primary-brand hover:text-white transition-all duration-300 cursor-pointer"
                  aria-label="Previous products"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextProductSlide}
                  className="w-11 h-11 rounded-full bg-white border border-[#e0bec3]/30 hover:border-primary-brand text-dark-choco flex items-center justify-center shadow-md hover:bg-primary-brand hover:text-white transition-all duration-300 cursor-pointer"
                  aria-label="Next products"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative mt-8">
          {/* Viewport for slider */}
          <div className="overflow-hidden py-4">
            <div 
              className="flex transition-transform duration-500 ease-out -mx-4"
              style={{ transform: `translateX(-${currentSlide * (100 / visibleCards)}%)` }}
            >
              {products.map((cake) => (
                <div
                  key={cake.id}
                  className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-4"
                >
                  <div
                    onClick={() => onSelectProduct(cake)}
                    className="bg-white rounded-3xl border border-[#e0bec3]/20 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col group h-full"
                  >
                    <div className="relative aspect-[4/3] bg-[#fff8f7] overflow-hidden">
                      <BestsellerCarousel product={cake} />
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-serif text-xl font-bold text-dark-choco group-hover:text-primary-brand transition-colors line-clamp-1">
                            {cake.name}
                          </h3>
                          <span className="font-sans font-bold text-lg text-primary-brand text-right shrink-0">
                            ₹{cake.price}
                          </span>
                        </div>
                        <p className="font-sans text-choco-light/80 text-xs line-clamp-2 leading-relaxed">
                          {cake.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#e0bec3]/20">
                        <span className="font-mono text-xs text-choco-light/60 uppercase">{cake.flavor}</span>
                        <div className="flex items-center gap-1.5 bg-[#fff0ef] px-2.5 py-1 rounded-full">
                          <Star className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                          <span className="font-sans font-bold text-xs text-[#b01c52]">{cake.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Custom Cake Design Center */}
      <section className="bg-[#fff5f4]/50 border-y border-[#e0bec3]/30 py-24" id="custom-design">
        <div className="max-w-7xl mx-auto px-5 md:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Custom Cake Explanations / Creative Block */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 bg-[#ffdad7] px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-primary-brand" />
              <span className="font-sans text-xs font-bold text-primary-brand uppercase tracking-wider">Bespoke Couture Cakes</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-choco leading-[1.15] tracking-tight">
              Design Your <br />
              Ideal Celebration Cake
            </h2>
            
            <p className="font-sans text-choco-light/90 text-base leading-relaxed">
              Have a custom wedding theme or a special birthday aesthetic in mind? Fill out our design workbook. Submit sketches, inspiration swatches, or color charts. Our head pastry designer will review your details and correspond with you within 24 hours.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#ffdad7] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-primary-brand" />
                </div>
                <span className="font-sans text-sm font-semibold text-dark-choco">Completely custom frosting & layering</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#ffdad7] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-primary-brand" />
                </div>
                <span className="font-sans text-sm font-semibold text-dark-choco">Direct chef revision & feedback cycle</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#ffdad7] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-primary-brand" />
                </div>
                <span className="font-sans text-sm font-semibold text-dark-choco">Priority chilled courier reservation</span>
              </div>
            </div>
          </div>

          {/* Interactive Form Workbook */}
          <div className="lg:col-span-7 bg-white rounded-[32px] p-8 md:p-10 shadow-xl border border-[#e0bec3]/30">
            {customOrderSuccess ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-dark-choco">Workbook Submitted Successfully!</h3>
                <p className="font-sans text-choco-light/80 text-sm max-w-md mx-auto">
                  Your custom blueprint order has been catalogued under ID <strong className="text-primary-brand">{createdOrderId}</strong>. Chef Caroline and her helpers will refine this draft and email you the quote details.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setCustomOrderSuccess(false)}
                    className="bg-primary-brand hover:bg-primary-brand-hover text-white font-sans font-semibold text-sm px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    Create Another Draft
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCustomOrderSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Select Base Flavor */}
                  <div>
                    <label className="block text-xs font-sans font-bold text-dark-choco/80 uppercase tracking-widest mb-2.5">
                      1. Primary Flavor Note
                    </label>
                    <select
                      value={flavor}
                      onChange={(e) => setFlavor(e.target.value)}
                      className="w-full bg-[#fff0ef]/50 border border-[#e0bec3] rounded-2xl py-3.5 px-4 text-dark-choco font-sans text-sm outline-none focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all"
                    >
                      <option>Valrhona Chocolate</option>
                      <option>Madagascar Vanilla</option>
                      <option>Wild Strawberry</option>
                      <option>Salted Caramel</option>
                      <option>Lemon Poppyseed</option>
                    </select>
                  </div>

                  {/* Select Size / Tiers */}
                  <div>
                    <label className="block text-xs font-sans font-bold text-dark-choco/80 uppercase tracking-widest mb-2.5">
                      2. Size / Layer Counts
                    </label>
                    <select
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="w-full bg-[#fff0ef]/50 border border-[#e0bec3] rounded-2xl py-3.5 px-4 text-dark-choco font-sans text-sm outline-none focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all"
                    >
                      <option>6" Small (Serves 6)</option>
                      <option>8" Medium (Serves 12)</option>
                      <option>10" Large (Serves 20)</option>
                      <option>Bespoke Multi-Tiered (Party size)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Calendar Input / Custom Date */}
                  <div>
                    <label className="block text-xs font-sans font-bold text-dark-choco/80 uppercase tracking-widest mb-2.5">
                      3. Expected Feast Window
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className="w-full bg-[#fff0ef]/50 border border-[#e0bec3] rounded-2xl py-3.5 pl-10 pr-4 text-dark-choco font-sans text-sm outline-none focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all"
                        required
                      />
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-primary-brand/70" />
                    </div>
                  </div>

                  {/* Upload reference design */}
                  <div>
                    <label className="block text-xs font-sans font-bold text-dark-choco/80 uppercase tracking-widest mb-2.5">
                      4. Inspo File
                    </label>
                    <div
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#e0bec3] hover:border-primary-brand rounded-2xl p-3.5 text-center cursor-pointer hover:bg-blush-light/30 transition-all flex flex-col justify-center items-center h-[56px]"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                      {uploadedImageName ? (
                        <span className="text-xs font-sans text-primary-brand font-medium truncate max-w-[220px]">
                          ✓ {uploadedImageName}
                        </span>
                      ) : (
                        <div className="flex items-center gap-2 text-xs font-sans font-semibold text-[#b01c52]">
                          <Upload className="w-4 h-4 shrink-0" />
                          <span>Drag & Drop / Click</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Optional Design Notes */}
                <div>
                  <label className="block text-xs font-sans font-bold text-dark-choco/80 uppercase tracking-widest mb-2.5">
                    Creative specifications & notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g., Pastel purple shades, message card text: 'Happy Silver Jubilee!', gluten-free adjustments..."
                    className="w-full bg-[#fff0ef]/50 border border-[#e0bec3] rounded-2xl p-4 text-dark-choco font-sans text-sm outline-none focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all placeholder-choco-light/50"
                  />
                </div>

                {/* Submitting Order CTA */}
                <button
                  type="submit"
                  className="w-full bg-primary-brand hover:bg-primary-brand-hover text-white font-sans font-bold text-sm py-4 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-primary-brand/20"
                >
                  <Sparkles className="w-4 h-4 inline" />
                  <span>Submit Design Blueprint Draft</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Modern Grid of Testimonials / Reviews */}
      <section className="max-w-7xl mx-auto px-5 md:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16" id="reviews-section">
        {/* Left column: reviews and star metric listing */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-primary-brand font-bold">Patron Love</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-choco tracking-tight">
              A Taste of Happiness
            </h2>
            <p className="font-sans text-choco-light/80 text-sm max-w-lg mt-2">
              Hear directly from our wonderful patrons! Their moments of joy are the greatest ingredients we put in our bowls.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white border border-[#e0bec3]/20 rounded-2xl p-6 shadow-sm space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-brand text-white font-serif font-bold text-sm flex items-center justify-center shrink-0 shadow-inner">
                      {rev.initials}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-sm text-dark-choco">{rev.author}</h4>
                      <p className="font-sans text-[11px] text-choco-light/60">{rev.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 bg-[#fff0ef] px-3 py-1 rounded-full text-xs font-sans text-[#b01c52] font-semibold">
                    <Star className="w-3.5 h-3.5 fill-rose-400 text-rose-400 shrink-0" />
                    <span>{rev.rating}.0</span>
                  </div>
                </div>

                <p className="font-sans text-choco-light/90 text-sm italic leading-relaxed">
                  "{rev.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Form to leave custom review with rating selector */}
        <div className="lg:col-span-5 bg-[#fff0ef]/40 border border-[#e0bec3]/30 rounded-3xl p-8 shadow-sm h-fit">
          <div className="space-y-4 mb-6">
            <h3 className="font-serif text-2xl font-bold text-dark-choco">Share Your Slice</h3>
            <p className="font-sans text-choco-light/80 text-xs leading-relaxed">
              Order from CherryOnTop recently? Let other cake lovers hear about your experience.
            </p>
          </div>

          {reviewSubmitSuccess ? (
            <div className="text-center py-8 space-y-4 bg-white rounded-2xl p-6 border border-emerald-200">
              <span className="text-emerald-600 outline-rose outline-4 font-serif font-bold text-lg block">Thank You!</span>
              <p className="font-sans text-choco-light/75 text-xs">
                Your review has been successfully processed and catalogued. Keep baking sweet loops!
              </p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-5">
              <div>
                <label className="block font-sans text-xs font-semibold text-dark-choco mb-2.5">
                  Your Noble Name
                </label>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="E.g., Margaret Cavendish"
                  className="w-full bg-white border border-[#e0bec3] rounded-xl py-3.5 px-4 text-dark-choco font-sans text-sm focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-dark-choco mb-2.5">
                  Your Rating Level
                </label>
                <div className="flex items-center gap-2 bg-white border border-[#e0bec3] w-fit rounded-xl p-2 px-3">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setReviewRating(starValue)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 transition-all ${
                          starValue <= reviewRating ? 'fill-rose-400 text-rose-400' : 'text-[#e0bec3]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-dark-choco mb-2.5">
                  Your Experience Details
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="How did the frosting feel? Was it perfectly sweetened? Comment on the delivery as well..."
                  className="w-full bg-white border border-[#e0bec3] rounded-xl p-4 text-dark-choco font-sans text-sm focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#b01c52] hover:bg-[#90113f] text-white font-sans font-bold text-sm py-3.5 px-6 rounded-xl transition-all cursor-pointer shadow-md shadow-primary-brand/10"
              >
                Publish Feedback Note
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Sun-Drenched Kitchen Instagram Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-20 text-center space-y-12">
        <div className="space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#b01c52] font-semibold">Behind the glass</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-choco">Follow the studio @CherryOnTop</h2>
          <div className="w-12 h-0.5 bg-primary-brand mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {INSTAGRAM_PHOTOS.map((url, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-sm group cursor-pointer border border-[#e0bec3]/30"
            >
              <img
                src={url}
                alt={`Studio process ${idx + 1}`}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110 group-hover:brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary-brand/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white bg-dark-choco/40 p-2 rounded-full backdrop-blur-md">
                  <Star className="w-5 h-5 fill-white text-white" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Decorative Visit Shop Block & Map Placeholder */}
      <section className="max-w-7xl mx-auto px-5 md:px-20 pb-12">
        <div className="bg-[#b01c52] rounded-[40px] p-8 md:p-16 text-white grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden shadow-xl">
          {/* Subtle design element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

          <div className="lg:col-span-6 space-y-6 relative z-10">
            <span className="font-mono text-[#ffb1c1] text-xs uppercase tracking-widest">A sweet sanctuary</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">Visit the Boutique</h2>
            <p className="font-sans text-[#ffe9e7]/90 leading-relaxed text-sm md:text-base">
              Step inside CherryOnTop to witness original cake sculptures, purchase seasonal fresh cupcakes, or sample chocolate textures curated directly by our bakery chefs. Enjoy complementary organic drip coffee with every slice. 
            </p>
            <div className="space-y-4 pt-4 border-t border-white/20">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#ffb1c1] shrink-0" />
                <span className="font-sans text-sm font-semibold">Jhanjirmagala, Near Mangala temple, Cuttack, Odisha 753009</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#ffb1c1] shrink-0" />
                <span className="font-sans text-sm">Mon–Sun: 9:30 AM – 9:30 PM (Direct storefront pickup)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative z-10 w-full h-[300px] md:h-[350px] rounded-3xl overflow-hidden border border-white/20 bg-[#fff5f4] shadow-inner flex flex-col justify-between p-6">
            {/* The SVG Styled Map Background */}
            <div className="absolute inset-0 opacity-80 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Parks */}
                <rect x="20" y="30" width="80" height="90" rx="16" fill="#e2f0d9" />
                <rect x="290" y="180" width="90" height="100" rx="16" fill="#e2f0d9" />
                {/* River/Water */}
                <path d="M -10 250 C 150 250, 200 120, 410 120" stroke="#d5e8f4" strokeWidth="32" strokeLinecap="round" />
                {/* Grid Lines/Streets */}
                <line x1="-10" y1="80" x2="410" y2="80" stroke="#f2dedd" strokeWidth="6" />
                <line x1="-10" y1="160" x2="410" y2="160" stroke="#f2dedd" strokeWidth="6" />
                <line x1="120" y1="-10" x2="120" y2="310" stroke="#f2dedd" strokeWidth="6" />
                <line x1="260" y1="-10" x2="260" y2="310" stroke="#f2dedd" strokeWidth="6" />
                <path d="M 50 160 C 120 160, 200 240, 260 240" stroke="#f2dedd" strokeWidth="6" fill="none" />
                
                {/* Street Names text */}
                <text x="50" y="74" fill="#8d7775" fontSize="8" fontFamily="sans-serif" letterSpacing="1">SWEET TOOTH LN</text>
                <text x="126" y="200" fill="#8d7775" fontSize="8" fontFamily="sans-serif" letterSpacing="1" transform="rotate(90 126 200)">BROADWAY ARCADE</text>
              </svg>
            </div>

            {/* Pulsing Boutique Pin Marker */}
            <div className="absolute top-[160px] left-[260px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-primary-brand opacity-40"></span>
                <div className="relative bg-primary-brand text-white p-2.5 rounded-full shadow-lg border-2 border-white">
                  <MapPin className="w-5 h-5 fill-white text-primary-brand" />
                </div>
              </div>
              <div className="mt-2.5 bg-dark-choco text-white text-[10px] font-sans font-bold px-2.5 py-1 rounded-md shadow-md whitespace-nowrap">
                CherryOnTop Boutique
              </div>
            </div>

            {/* Bottom floating details card overlay */}
            <div className="relative z-10 mt-auto bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#e0bec3]/30 shadow-md max-w-sm flex items-center gap-3">
              <div className="p-2 bg-[#fff0ef] rounded-xl text-[#b01c52]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-sans text-xs font-bold text-dark-choco">Valet Preorder Collection</span>
                <span className="block font-sans text-[11px] text-choco-light/75">Complementary valet parking at Broadway Arcade entrance</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
