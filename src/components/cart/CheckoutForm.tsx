"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, CreditCard, ArrowRight, CheckCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils/formatters";
import type { Cart, ShippingAddress } from "@/lib/types";

interface CheckoutFormProps {
  cart: Cart;
}

interface FormErrors {
  [key: string]: string;
}

const inputClass = (error?: string) =>
  `w-full bg-white/5 border ${
    error ? "border-red-500/50" : "border-white/10"
  } text-brand-white placeholder:text-brand-white/25 font-inter text-sm px-4 py-3 outline-none focus:border-brand-gold/50 transition-colors`;

export default function CheckoutForm({ cart }: CheckoutFormProps) {
  const [step, setStep] = useState<"shipping" | "payment" | "success">("shipping");
  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [shipping, setShipping] = useState<ShippingAddress>({
    firstName: "",
    lastName: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    phone: "",
  });

  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardName, setCardName] = useState("");

  const validateShipping = (): boolean => {
    const newErrors: FormErrors = {};
    if (!email.trim() || !email.includes("@")) newErrors.email = "Valid email required.";
    if (!shipping.firstName.trim()) newErrors.firstName = "First name required.";
    if (!shipping.lastName.trim()) newErrors.lastName = "Last name required.";
    if (!shipping.address1.trim()) newErrors.address1 = "Address required.";
    if (!shipping.city.trim()) newErrors.city = "City required.";
    if (!shipping.state.trim()) newErrors.state = "State required.";
    if (!shipping.zip.trim()) newErrors.zip = "ZIP code required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = (): boolean => {
    const newErrors: FormErrors = {};
    if (!cardName.trim()) newErrors.cardName = "Cardholder name required.";
    if (!cardNumber.trim() || cardNumber.replace(/\s/g, "").length < 16)
      newErrors.cardNumber = "Valid card number required.";
    if (!cardExpiry.trim() || cardExpiry.length < 5)
      newErrors.cardExpiry = "Valid expiry date required.";
    if (!cardCvc.trim() || cardCvc.length < 3)
      newErrors.cardCvc = "Valid CVV required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingContinue = () => {
    if (validateShipping()) {
      setStep("payment");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePlaceOrder = async () => {
    if (!validatePayment()) return;
    setIsLoading(true);

    // ============================================================
    // STRIPE INTEGRATION POINT
    // Replace mock below with:
    // 1. Create payment intent: POST /api/stripe/payment-intent
    // 2. Confirm payment with Stripe.js: stripe.confirmCardPayment(clientSecret, ...)
    // 3. On success, create order record and send confirmation email
    // ============================================================

    // Mock payment processing delay
    await new Promise((r) => setTimeout(r, 2000));

    setIsLoading(false);
    setStep("success");
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})/g, "$1 ").trim();
  };

  // Format expiry
  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  if (step === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-6"
      >
        <CheckCircle size={56} className="text-brand-gold mx-auto mb-6" />
        <h2 className="font-montserrat text-3xl font-black text-brand-white uppercase tracking-tight mb-3">
          Order Confirmed!
        </h2>
        <p className="font-inter text-base text-brand-white/50 mb-2">
          Thank you for your order. You&apos;ll receive a confirmation email at{" "}
          <span className="text-brand-gold">{email}</span>.
        </p>
        <p className="font-inter text-sm text-brand-white/40 mb-10">
          Estimated delivery: 5–8 business days.
        </p>
        <a
          href="/shop"
          className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors"
        >
          Continue Shopping
          <ArrowRight size={14} />
        </a>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
      {/* Form */}
      <div className="lg:col-span-3">
        {/* Steps indicator */}
        <div className="flex items-center gap-4 mb-8">
          {["shipping", "payment"].map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-montserrat text-xs font-bold transition-colors ${
                  step === s
                    ? "bg-brand-gold text-brand-black"
                    : i < ["shipping", "payment"].indexOf(step)
                    ? "bg-brand-gold/20 text-brand-gold border border-brand-gold"
                    : "bg-white/5 text-brand-white/30 border border-white/10"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`font-montserrat text-xs uppercase tracking-widest ${
                  step === s ? "text-brand-white font-semibold" : "text-brand-white/30"
                }`}
              >
                {s}
              </span>
              {i < 1 && <div className="w-8 h-px bg-white/10" />}
            </div>
          ))}
        </div>

        {/* Shipping Form */}
        {step === "shipping" && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            <div>
              <label className="block font-montserrat text-xs font-semibold tracking-widest text-brand-white/50 uppercase mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className={inputClass(errors.email)}
              />
              {errors.email && <p className="font-inter text-xs text-red-400 mt-1">{errors.email}</p>}
            </div>

            <div className="pt-4 border-t border-white/5">
              <h3 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-4">
                Shipping Address
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={shipping.firstName}
                      onChange={(e) => setShipping((p) => ({ ...p, firstName: e.target.value }))}
                      placeholder="First name"
                      className={inputClass(errors.firstName)}
                    />
                    {errors.firstName && <p className="font-inter text-xs text-red-400 mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={shipping.lastName}
                      onChange={(e) => setShipping((p) => ({ ...p, lastName: e.target.value }))}
                      placeholder="Last name"
                      className={inputClass(errors.lastName)}
                    />
                    {errors.lastName && <p className="font-inter text-xs text-red-400 mt-1">{errors.lastName}</p>}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={shipping.address1}
                    onChange={(e) => setShipping((p) => ({ ...p, address1: e.target.value }))}
                    placeholder="Address line 1"
                    className={inputClass(errors.address1)}
                  />
                  {errors.address1 && <p className="font-inter text-xs text-red-400 mt-1">{errors.address1}</p>}
                </div>

                <input
                  type="text"
                  value={shipping.address2}
                  onChange={(e) => setShipping((p) => ({ ...p, address2: e.target.value }))}
                  placeholder="Apartment, suite, unit (optional)"
                  className={inputClass()}
                />

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <input
                      type="text"
                      value={shipping.city}
                      onChange={(e) => setShipping((p) => ({ ...p, city: e.target.value }))}
                      placeholder="City"
                      className={inputClass(errors.city)}
                    />
                    {errors.city && <p className="font-inter text-xs text-red-400 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={shipping.state}
                      onChange={(e) => setShipping((p) => ({ ...p, state: e.target.value }))}
                      placeholder="State"
                      className={inputClass(errors.state)}
                    />
                    {errors.state && <p className="font-inter text-xs text-red-400 mt-1">{errors.state}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={shipping.zip}
                      onChange={(e) => setShipping((p) => ({ ...p, zip: e.target.value }))}
                      placeholder="ZIP code"
                      className={inputClass(errors.zip)}
                    />
                    {errors.zip && <p className="font-inter text-xs text-red-400 mt-1">{errors.zip}</p>}
                  </div>
                  <select
                    value={shipping.country}
                    onChange={(e) => setShipping((p) => ({ ...p, country: e.target.value }))}
                    className={inputClass() + " cursor-pointer appearance-none"}
                  >
                    <option value="US" className="bg-zinc-900">United States</option>
                    <option value="CA" className="bg-zinc-900">Canada</option>
                    <option value="GB" className="bg-zinc-900">United Kingdom</option>
                    <option value="AU" className="bg-zinc-900">Australia</option>
                    <option value="NG" className="bg-zinc-900">Nigeria</option>
                    <option value="GH" className="bg-zinc-900">Ghana</option>
                  </select>
                </div>

                <input
                  type="tel"
                  value={shipping.phone}
                  onChange={(e) => setShipping((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone number (optional)"
                  className={inputClass()}
                />
              </div>
            </div>

            <button
              onClick={handleShippingContinue}
              className="w-full flex items-center justify-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase py-4 hover:bg-brand-gold-light transition-colors mt-4"
            >
              Continue to Payment
              <ArrowRight size={14} />
            </button>
          </motion.div>
        )}

        {/* Payment Form */}
        {step === "payment" && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            {/* Shipping summary */}
            <div className="bg-white/5 border border-white/5 p-4 rounded-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-montserrat text-xs text-brand-white/40 uppercase tracking-widest mb-1">
                    Shipping to
                  </p>
                  <p className="font-inter text-sm text-brand-white">
                    {shipping.firstName} {shipping.lastName}
                  </p>
                  <p className="font-inter text-sm text-brand-white/60">
                    {shipping.address1}, {shipping.city}, {shipping.state} {shipping.zip}
                  </p>
                </div>
                <button
                  onClick={() => setStep("shipping")}
                  className="font-montserrat text-xs text-brand-gold uppercase tracking-widest hover:text-brand-gold-light transition-colors"
                >
                  Edit
                </button>
              </div>
            </div>

            {/* Card info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Lock size={14} className="text-brand-gold/60" />
                <p className="font-montserrat text-xs text-brand-white/40 uppercase tracking-widest">
                  Secure Payment
                </p>
                <CreditCard size={14} className="text-brand-white/20 ml-auto" />
              </div>

              {/* 
                STRIPE INTEGRATION POINT:
                Replace this custom card form with Stripe Elements:
                
                import { CardElement } from '@stripe/react-stripe-js';
                <CardElement options={{ style: { base: { color: '#F5F5F5', ... } } }} />
              */}

              <div>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Cardholder name"
                  className={inputClass(errors.cardName)}
                />
                {errors.cardName && <p className="font-inter text-xs text-red-400 mt-1">{errors.cardName}</p>}
              </div>

              <div>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className={inputClass(errors.cardNumber)}
                />
                {errors.cardNumber && <p className="font-inter text-xs text-red-400 mt-1">{errors.cardNumber}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    maxLength={5}
                    className={inputClass(errors.cardExpiry)}
                  />
                  {errors.cardExpiry && <p className="font-inter text-xs text-red-400 mt-1">{errors.cardExpiry}</p>}
                </div>
                <div>
                  <input
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="CVV"
                    className={inputClass(errors.cardCvc)}
                  />
                  {errors.cardCvc && <p className="font-inter text-xs text-red-400 mt-1">{errors.cardCvc}</p>}
                </div>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase py-4 hover:bg-brand-gold-light transition-colors disabled:opacity-60 mt-4"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-brand-black/30 border-t-brand-black rounded-full animate-spin" />
                  Processing...
                </span>
              ) : (
                <>
                  <Lock size={14} />
                  Place Order · {formatPrice(cart.total)}
                </>
              )}
            </button>

            <p className="font-inter text-xs text-brand-white/25 text-center">
              Your payment information is encrypted and secure. We never store card details.
            </p>
          </motion.div>
        )}
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:col-span-2">
        <div className="bg-zinc-900/50 border border-white/5 p-6 sticky top-8">
          <h3 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-6">
            Order Summary
          </h3>

          <div className="space-y-4 mb-6">
            {cart.items.map((item) => (
              <div key={item.variant.id} className="flex gap-3">
                <div className="relative w-14 h-16 bg-zinc-800 flex-shrink-0 overflow-hidden">
                  {item.product.images[0] && (
                    <img
                      src={item.product.images[0].url}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-brand-black font-montserrat text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-montserrat text-xs font-bold text-brand-white uppercase line-clamp-1">
                    {item.product.title}
                  </p>
                  <p className="font-inter text-xs text-brand-white/40">
                    {item.variant.selectedOptions.map((o) => o.value).join(" / ")}
                  </p>
                </div>
                <p className="font-montserrat text-sm font-bold text-brand-white">
                  {formatPrice(item.variant.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-4 space-y-2">
            <div className="flex justify-between font-inter text-sm text-brand-white/50">
              <span>Subtotal</span>
              <span>{formatPrice(cart.subtotal)}</span>
            </div>
            <div className="flex justify-between font-inter text-sm text-brand-white/50">
              <span>Shipping</span>
              <span>
                {cart.shipping === 0 ? (
                  <span className="text-brand-gold">Free</span>
                ) : (
                  formatPrice(cart.shipping)
                )}
              </span>
            </div>
            <div className="flex justify-between font-inter text-sm text-brand-white/50">
              <span>Tax (8%)</span>
              <span>{formatPrice(cart.tax)}</span>
            </div>
            <div className="flex justify-between font-montserrat text-base font-bold text-brand-white pt-3 border-t border-white/10">
              <span>Total</span>
              <span>{formatPrice(cart.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
