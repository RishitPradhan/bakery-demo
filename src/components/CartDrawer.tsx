import React, { useState, useMemo } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CreditCard, Lock, Check, Ticket, MapPin, Calendar } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  // Checkout flow states
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutWording, setCheckoutWording] = useState('');
  const [checkoutSuccessTicket, setCheckoutSuccessTicket] = useState<any>(null);

  // Subtotal calculations
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      let itemPrice = item.product.price;
      // Re-apply weight pricing formula for accurate invoice displays
      if (item.weight.startsWith('6-inch')) {
        itemPrice = Math.max(item.product.price - 80, 45);
      } else if (item.weight.startsWith('10-inch')) {
        itemPrice = item.product.price + 180;
      } else if (item.weight.startsWith('Bespoke')) {
        itemPrice = item.product.price + 450;
      }
      return sum + (itemPrice * item.quantity);
    }, 0);
  }, [cart]);

  const deliveryFee = subtotal > 750 ? 0 : 99.90;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName.trim() || !checkoutPhone.trim() || !checkoutAddress.trim()) {
      alert('Please fill out the delivery coordinates.');
      return;
    }

    const ticketId = `COT-TKT-${Math.floor(100000 + Math.random() * 900000)}`;
    const ticketData = {
      id: ticketId,
      customer: checkoutName,
      phone: checkoutPhone,
      address: checkoutAddress,
      customText: checkoutWording || 'No extra wording requested',
      items: [...cart],
      costSubtotal: subtotal,
      costDelivery: deliveryFee,
      costTotal: grandTotal,
      estDelivery: cart[0]?.deliveryDate || new Date(Date.now() + 3*24*60*60*1000).toISOString().split('T')[0],
    };

    setCheckoutSuccessTicket(ticketData);
    setIsCheckoutStep(false);
    
    // Clear user variables
    setCheckoutName('');
    setCheckoutPhone('');
    setCheckoutAddress('');
    setCheckoutWording('');
  };

  const handleConcludeOrder = () => {
    onClearCart();
    setCheckoutSuccessTicket(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-dark-choco/50 backdrop-blur-sm flex justify-end animate-fadeIn">
      {/* Click outside backdrop close helper */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Drawer content core sheet */}
      <div className="relative bg-cream-bg w-full max-w-lg h-full shadow-2xl flex flex-col justify-between border-l border-[#e0bec3]/30 z-10 p-6 md:p-8 overflow-y-auto">
        
        {/* Ticket Success Invoice view */}
        {checkoutSuccessTicket ? (
          <div className="h-full flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-dark-choco">Order Booked Successfully!</h3>
                <p className="font-sans text-xs text-choco-light/75">
                  Baking reservation confirmed. Save your checkout ticket below.
                </p>
              </div>

              {/* Styled printable client invoice card */}
              <div className="bg-white border-2 border-dashed border-[#e0bec3] rounded-3xl p-6 space-y-5 shadow-sm font-sans relative overflow-hidden">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-cream-bg rounded-full border-r border-b border-[#e0bec3]" />
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-cream-bg rounded-full border-l border-b border-[#e0bec3]" />
                
                <div className="flex justify-between items-center pb-3 border-b border-[#e0bec3]/30">
                  <span className="font-serif font-extrabold text-[#b01c52]">CherryOnTop Ticket</span>
                  <span className="font-mono text-xs font-bold text-choco-light bg-[#ffe9e7] px-2 py-0.5 rounded-full">
                    {checkoutSuccessTicket.id}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-choco-light/60">Patron Name:</span>
                    <span className="font-bold text-dark-choco">{checkoutSuccessTicket.customer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-choco-light/60">Contact Phone:</span>
                    <span className="font-bold text-dark-choco">{checkoutSuccessTicket.phone}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-choco-light/60 shrink-0 mr-4">Address:</span>
                    <span className="font-bold text-dark-choco text-right">{checkoutSuccessTicket.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-choco-light/60">Estimated Delivery:</span>
                    <span className="font-bold text-primary-brand">{checkoutSuccessTicket.estDelivery}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-choco-light/60">Wording requested:</span>
                    <span className="font-bold text-dark-choco underline">{checkoutSuccessTicket.customText}</span>
                  </div>
                </div>

                <div className="border-t border-[#e0bec3]/30 pt-4 space-y-2">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#ffb1c1] mb-1">Items Configured:</span>
                  {checkoutSuccessTicket.items.map((item: CartItem) => {
                    let price = item.product.price;
                    if (item.weight.startsWith('6-inch')) price = Math.max(item.product.price - 80, 45);
                    else if (item.weight.startsWith('10-inch')) price = item.product.price + 180;
                    else if (item.weight.startsWith('Bespoke')) price = item.product.price + 450;

                    return (
                      <div key={item.id} className="flex justify-between text-xs font-sans">
                        <span className="text-dark-choco truncate max-w-[240px]">
                          {item.quantity}x {item.product.name} ({item.weight})
                        </span>
                        <span className="font-bold text-dark-choco">₹{(price * item.quantity).toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-[#e0bec3]/30 pt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-choco-light/60">Subtotal</span>
                    <span>₹{checkoutSuccessTicket.costSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-choco-light/60">Chilled Courier delivery</span>
                    <span>{checkoutSuccessTicket.costDelivery === 0 ? 'FREE' : `₹${checkoutSuccessTicket.costDelivery.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-[#e0bec3]/20 pt-2 text-[#b01c52]">
                    <span>Grand Total:</span>
                    <span>₹{checkoutSuccessTicket.costTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <span className="text-[10px] font-mono text-[#6a6064] uppercase tracking-wide">
                    Present this ticket at door delivery • Hand-made in Cuttack
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleConcludeOrder}
              className="w-full bg-[#b01c52] hover:bg-[#90113f] text-white font-sans font-bold py-3 rounded-full text-center cursor-pointer shadow-md"
            >
              Conclude Order & Empty Basket
            </button>
          </div>
        ) : (
          /* Standard Shopping list flow / checkout form */
          <>
            {/* Header top section */}
            <div className="flex justify-between items-center border-b border-[#e0bec3]/20 pb-4">
              <span className="font-serif text-2xl font-bold text-dark-choco flex items-center gap-2.5">
                <ShoppingBag className="w-5.5 h-5.5 text-primary-brand" />
                <span>Your Sweet Basket</span>
              </span>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-choco-light hover:bg-[#ffe2df] transition-colors cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Empty list representation */}
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4 py-16">
                <div className="p-4 bg-[#ffe9e7] rounded-full text-primary-brand">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-xl font-bold text-dark-choco">Your design bag is empty</h4>
                <p className="font-sans text-xs text-choco-light/75 max-w-xs leading-relaxed">
                  Head over to our sweet catalogue and configure a delicious velvet cake with custom buttercream options!
                </p>
                <button
                  onClick={onClose}
                  className="bg-primary-brand text-white font-sans font-semibold text-xs px-5 py-2.5 rounded-full hover:scale-105 transition-transform cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              /* Non-empty flow content */
              <>
                {/* Switch between shopping list view and checkout form details */}
                {!isCheckoutStep ? (
                  <div className="flex-1 overflow-y-auto py-5 pr-1 space-y-4 custom-scrollbar">
                    {cart.map((item) => {
                      let price = item.product.price;
                      if (item.weight.startsWith('6-inch')) price = Math.max(item.product.price - 80, 45);
                      else if (item.weight.startsWith('10-inch')) price = item.product.price + 180;
                      else if (item.weight.startsWith('Bespoke')) price = item.product.price + 450;

                      return (
                        <div
                          key={item.id}
                          className="bg-white border border-[#e0bec3]/25 rounded-2xl p-4 flex gap-4 hover:shadow-xs transition-shadow"
                        >
                          {/* Thumbnail left */}
                          <div className="w-20 h-20 bg-cream-bg rounded-xl overflow-hidden shrink-0">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>

                          {/* Content right */}
                          <div className="flex-1 flex flex-col justify-between min-w-0">
                            <div className="space-y-1">
                              <div className="flex justify-between items-start gap-2">
                                <h4 className="font-serif font-bold text-dark-choco text-sm truncate">
                                  {item.product.name}
                                </h4>
                                <span className="font-sans font-bold text-sm text-primary-brand whitespace-nowrap">
                                  ₹{(price * item.quantity).toFixed(2)}
                                </span>
                              </div>

                              {/* Customization Details metadata pills */}
                              <div className="flex flex-wrap gap-1 items-center">
                                <span className="bg-[#fff0ef] text-primary-brand text-[9px] px-1.5 py-0.5 rounded font-sans">
                                  Size: {item.weight}
                                </span>
                                <span className="bg-[#fff0ef] text-primary-brand text-[9px] px-1.5 py-0.5 rounded font-sans">
                                  Icing: {item.frosting}
                                </span>
                              </div>
                            </div>

                            {/* Option Quantity triggers and delete */}
                            <div className="flex items-center justify-between pt-2">
                              {/* Date warning */}
                              <span className="text-[9px] font-sans font-bold text-[#eadce1] text-choco-light/50 flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-[#b01c52]/60" />
                                <span>{item.deliveryDate}</span>
                              </span>

                              <div className="flex items-center gap-3">
                                {/* Minus plus helper */}
                                <div className="flex items-center border border-[#e0bec3]/40 rounded-lg bg-[#fff8f7]">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                    className="p-1 px-2.5 font-sans font-bold hover:bg-[#ffe9e7]"
                                    aria-label="Decrease quantity"
                                  >
                                    -
                                  </button>
                                  <span className="text-xs font-bold font-sans text-dark-choco min-w-4 text-center">{item.quantity}</span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 px-2.5 font-sans font-bold hover:bg-[#ffe9e7]"
                                    aria-label="Increase quantity"
                                  >
                                    +
                                  </button>
                                </div>

                                {/* Delete absolute button */}
                                <button
                                  onClick={() => onRemoveItem(item.id)}
                                  className="p-1 bg-[#fff0ef] text-[#b01c52] hover:bg-[#ffdad7] rounded-lg cursor-pointer transition-colors"
                                  aria-label="Delete item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Live checkout coordinates form */
                  <form onSubmit={handleCheckoutSubmit} className="flex-1 py-5 pr-1 space-y-4 overflow-y-auto custom-scrollbar">
                    <div className="space-y-4">
                      <span className="block text-xs font-sans font-bold text-primary-brand uppercase tracking-widest border-b border-[#e0bec3]/30 pb-2">
                        Delivery coordinates
                      </span>

                      <div>
                        <label className="block text-xs font-sans font-medium text-dark-choco mb-1.5">
                          Recipient's Full Name:
                        </label>
                        <input
                          type="text"
                          required
                          value={checkoutName}
                          onChange={(e) => setCheckoutName(e.target.value)}
                          placeholder="Your Noble Name"
                          className="w-full bg-white border border-[#e0bec3]/50 rounded-xl py-3 px-4 text-xs text-dark-choco focus:border-[#b01c52]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-sans font-medium text-dark-choco mb-1.5">
                          Delivery Phone Number:
                        </label>
                        <input
                          type="tel"
                          required
                          value={checkoutPhone}
                          onChange={(e) => setCheckoutPhone(e.target.value)}
                          placeholder="+91 70086 98752"
                          className="w-full bg-white border border-[#e0bec3]/50 rounded-xl py-3 px-4 text-xs text-dark-choco focus:border-[#b01c52]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-sans font-medium text-dark-choco mb-1.5">
                          Physical Street Address:
                        </label>
                        <input
                          type="text"
                          required
                          value={checkoutAddress}
                          onChange={(e) => setCheckoutAddress(e.target.value)}
                          placeholder="E.g., Jhanjirmagala, Cuttack, Odisha 753009"
                          className="w-full bg-white border border-[#e0bec3]/50 rounded-xl py-3 px-4 text-xs text-dark-choco focus:border-[#b01c52]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-sans font-medium text-dark-choco mb-1.5">
                          Written message on Cake (Complimentary):
                        </label>
                        <input
                          type="text"
                          value={checkoutWording}
                          onChange={(e) => setCheckoutWording(e.target.value)}
                          placeholder="E.g., 'Happy Anniversary Sophia!', 'Welcome Baby Liam!'"
                          className="w-full bg-white border border-[#e0bec3]/50 rounded-xl py-3 px-4 text-xs text-dark-choco focus:border-[#b01c52]"
                        />
                      </div>
                    </div>

                    <div className="bg-[#fff0ef] p-4 rounded-2xl flex items-start gap-2.5">
                      <Lock className="w-4 h-4 text-[#b01c52] shrink-0 mt-0.5" />
                      <p className="font-sans text-[10px] text-choco-light leading-relaxed">
                        Secure Cash on Courier Delivery (COD) booking. No upfront deposit required for general katalog products. Custom orders will hold draft quotes.
                      </p>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setIsCheckoutStep(false)}
                        className="w-1/2 bg-white border border-[#e0bec3] text-[#b01c52] py-3 rounded-full text-center text-xs font-sans font-bold cursor-pointer"
                      >
                        Adjust Items
                      </button>
                      <button
                        type="submit"
                        className="w-1/2 bg-[#b01c52] hover:bg-[#90113f] text-white py-3 rounded-full text-center text-xs font-sans font-bold cursor-pointer"
                      >
                        Proceed Booking
                      </button>
                    </div>
                  </form>
                )}

                {/* Subtotals and Checkout Trigger footer card */}
                {!isCheckoutStep && (
                  <div className="border-t border-[#e0bec3]/30 pt-6 space-y-4 bg-cream-bg">
                    <div className="space-y-2 text-xs font-sans">
                      <div className="flex justify-between">
                        <span className="text-choco-light/60">Subtotal:</span>
                        <span className="font-bold text-dark-choco">₹{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-choco-light/60">Climate-courier Delivery:</span>
                        <span className="font-semibold text-dark-choco">
                          {deliveryFee === 0 ? <strong className="text-emerald-600">FREE over ₹750</strong> : `₹${deliveryFee.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-[#b01c52] pt-2 border-t border-[#e0bec3]/10">
                        <span>Total Checkout Payment:</span>
                        <span>₹{grandTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsCheckoutStep(true)}
                      className="w-full bg-[#b01c52] hover:bg-[#90113f] text-white font-sans font-bold py-4 rounded-full text-center text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <Ticket className="w-4.5 h-4.5" />
                      <span>Prepare Checkout Booking</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

      </div>
    </div>
  );
}
