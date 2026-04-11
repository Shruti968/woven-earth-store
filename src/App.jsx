import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@supabase/supabase-js";

// ASSETS
import heroImg from "./assets/hero-bright.jpg";
import basketsImg from "./assets/cat-baskets.jpg";
import wallHangingsImg from "./assets/cat-wall-hangings.jpg";
import plantHangersImg from "./assets/cat-plant-hangers.jpg";
import weddingImg from "./assets/cat-wedding.jpg";
import curtainsImg from "./assets/cat-curtains.jpg";
import accessoriesImg from "./assets/cat-accessories.jpg";
import handsImg from "./assets/hands-weaving.jpg";
import insta1 from "./assets/insta-1.jpg";
import insta2 from "./assets/insta-2.jpg";
import insta3 from "./assets/insta-3.jpg";
import insta4 from "./assets/insta-4.jpg";
import insta5 from "./assets/insta-5.jpg";
import insta6 from "./assets/insta-6.jpg";

// ─── SUPABASE ────────────────────────────────────────────────────────────────
const supabase = createClient(
  "https://ewrajxcwybxkogtkacki.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3cmFqeGN3eWJ4a29ndGthY2tpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5MDY4MzYsImV4cCI6MjA5MTQ4MjgzNn0.pJtkre7YRYeD8RHlWR4s1j2OPlEtIowvmGZFXZ4yxSc"
);

// ─── RAZORPAY ────────────────────────────────────────────────────────────────
const RAZORPAY_KEY = "rzp_test_XXXXXXXXXXXXXXXX"; // ← replace with your key

function openRazorpay({ amount, description, onSuccess }) {
  const options = {
    key: RAZORPAY_KEY,
    amount: amount * 100,
    currency: "INR",
    name: "Woven Earth",
    description,
    theme: { color: "#5C4033" },
    handler: (response) => onSuccess(response.razorpay_payment_id),
  };
  if (window.Razorpay) {
    new window.Razorpay(options).open();
  } else {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => new window.Razorpay(options).open();
    document.body.appendChild(s);
  }
}

// ─── PRODUCTS (all prices in ₹) ──────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, img: wallHangingsImg,  name: "Celestial Wall",  price: 12000, motion: "Static Peace",     story: "Inspired by the alignment of stars, this piece brings a meditative rhythm to any blank wall.", aiGenerated: true },
  { id: 2, img: plantHangersImg,  name: "Flora Hanger",    price: 2650,  motion: "Weightless Breath", story: "Elevate your greenery with knots that let the sunlight pass through.", aiGenerated: true },
  { id: 3, img: basketsImg,       name: "Studio Basket",   price: 5650,  motion: "Gently Resting",   story: "A container for your favourite things, hand-woven with extra-thick organic cotton.", aiGenerated: true },
  { id: 4, img: curtainsImg,      name: "Sunset Drapes",   price: 15800, motion: "Filtering Light",  story: "Turn your window into a canvas. These drapes create soft, textured shadows.", aiGenerated: true },
  { id: 5, img: weddingImg,       name: "Union Backdrop",  price: 25750, motion: "Swaying in Promise",story: "Designed for moments of love. A timeless backdrop that becomes a family heirloom.", aiGenerated: true },
  { id: 6, img: accessoriesImg,   name: "Tassel Detail",   price: 2300,  motion: "Dancing with Air", story: "Small charms that bring a touch of the handmade to your daily life.", aiGenerated: true },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

const fadeUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
};

// ─── AUTH MODAL ──────────────────────────────────────────────────────────────
function AuthModal({ onClose, onAuth }) {
  const [mode, setMode] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleEmail() {
    setError(""); setLoading(true);
    try {
      if (mode === "signup") {
        const { error: e } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
        if (e) throw e;
        setSent(true);
      } else {
        const { data, error: e } = await supabase.auth.signInWithPassword({ email, password });
        if (e) throw e;
        onAuth(data.user);
        onClose();
      }
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  }

  async function handleGoogle() {
    setError(""); setLoading(true);
    const { error: e } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (e) setError(e.message);
    setLoading(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-md z-[500] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FDFBF7] rounded-[3rem] max-w-md w-full p-12 shadow-2xl relative overflow-hidden"
      >
        {/* decorative circle */}
        <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-16 -right-16 w-48 h-48 border border-[#EADBC8] rounded-full opacity-50" />

        <h2 className="text-4xl font-['Playfair_Display'] italic text-[#5C4033] mb-2">
          {mode === "login" ? "Welcome back." : "Join the Studio."}
        </h2>
        <p className="text-stone-400 text-sm mb-8 italic">
          {mode === "login" ? "Sign in to your Woven Earth account." : "Create your account to start shopping."}
        </p>

        {sent ? (
          <div className="text-center space-y-4 py-8">
            <div className="text-5xl">✉️</div>
            <p className="text-[#5C4033] font-medium">Check your email!</p>
            <p className="text-stone-400 text-sm">We've sent a confirmation link to <strong>{email}</strong></p>
            <button onClick={onClose} className="mt-4 text-sm text-stone-400 underline">Close</button>
          </div>
        ) : (
          <div className="space-y-4">
            {mode === "signup" && (
              <input
                placeholder="Your Name"
                value={name} onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#EADBC8] bg-white rounded-2xl px-5 py-3.5 text-sm text-[#3E2C23] outline-none focus:border-[#5C4033] transition"
              />
            )}
            <input
              placeholder="Email Address"
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#EADBC8] bg-white rounded-2xl px-5 py-3.5 text-sm text-[#3E2C23] outline-none focus:border-[#5C4033] transition"
            />
            <input
              placeholder="Password"
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#EADBC8] bg-white rounded-2xl px-5 py-3.5 text-sm text-[#3E2C23] outline-none focus:border-[#5C4033] transition"
            />

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button
              onClick={handleEmail} disabled={loading}
              className="w-full bg-[#5C4033] text-white py-4 rounded-full uppercase text-xs tracking-widest hover:scale-[1.02] transition disabled:opacity-50"
            >
              {loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
            </button>

            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-stone-200" />
              <span className="text-stone-300 text-xs">or</span>
              <div className="flex-1 h-px bg-stone-200" />
            </div>

            <button
              onClick={handleGoogle} disabled={loading}
              className="w-full border border-[#EADBC8] bg-white text-[#3E2C23] py-4 rounded-full text-xs uppercase tracking-widest hover:bg-[#F9F5EF] transition flex items-center justify-center gap-3"
            >
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>

            <p className="text-center text-xs text-stone-400 pt-2">
              {mode === "login" ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}
                className="text-[#5C4033] underline">
                {mode === "login" ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [toast, setToast] = useState("");

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  // ── Auth listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function addToCart(product) {
    setCartItems((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setSelectedProduct(null);
    showToast(`${product.name} added to bag 🧵`);
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }

  async function handleCheckout() {
    if (!cartItems.length) return;
    if (!user) { setCartOpen(false); setAuthOpen(true); return; }
    const desc = cartItems.map((i) => `${i.name} ×${i.qty}`).join(", ");
    openRazorpay({
      amount: cartTotal,
      description: desc,
      onSuccess: async (paymentId) => {
        // Save order to Supabase
        await supabase.from("orders").insert({
          user_id: user.id,
          user_email: user.email,
          items: cartItems.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
          total: cartTotal,
          payment_id: paymentId,
          created_at: new Date().toISOString(),
        });
        setCartItems([]);
        setCartOpen(false);
        setOrderSuccess(paymentId);
      },
    });
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    showToast("Signed out. See you soon! 🌿");
  }

  const userName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Friend";

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3E2C23] selection:bg-[#EADBC8] overflow-x-hidden font-['Inter']">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 md:px-20 py-6 z-[100] bg-white/50 backdrop-blur-2xl border-b border-stone-200/20">
        <div className="flex gap-8 text-[9px] uppercase tracking-[0.5em] font-bold text-stone-400">
          <a href="#shop" className="hover:text-[#5C4033] transition">Boutique</a>
          <a href="#muses" className="hover:text-[#5C4033] transition">The Muses</a>
          <a href="#about-macrame" className="hover:text-[#5C4033] transition">Our Craft</a>
          <a href="#creator" className="hover:text-[#5C4033] transition">The Maker</a>
        </div>

        <h1 className="text-2xl font-['Playfair_Display'] italic text-[#5C4033] tracking-tighter">
          Woven Earth
        </h1>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-[9px] uppercase tracking-widest text-stone-400 hidden md:block">
                Hi, {userName}
              </span>
              <button onClick={handleSignOut}
                className="text-[9px] uppercase tracking-widest text-stone-400 hover:text-[#5C4033] transition">
                Sign out
              </button>
            </div>
          ) : (
            <button onClick={() => setAuthOpen(true)}
              className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 hover:text-[#5C4033] transition">
              Sign In
            </button>
          )}
          <button onClick={() => setCartOpen(true)}
            className="text-[10px] uppercase tracking-[0.4em] font-black bg-[#5C4033] text-white px-7 py-2.5 rounded-full shadow-lg hover:scale-105 transition">
            Bag ({cartCount})
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <header className="relative h-screen flex items-center justify-center p-6">
        <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 3.5, ease: "easeOut" }}
          className="absolute inset-0 rounded-[4rem] overflow-hidden m-6">
          <img src={heroImg} className="w-full h-full object-cover" alt="hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/30" />
        </motion.div>

        <div className="relative text-center text-white space-y-6">
          <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}
            className="text-[9px] uppercase tracking-[1em] font-light text-white/70">
            Handcrafted in India
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0.05em" }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-8xl md:text-[12rem] font-['Playfair_Display'] italic leading-none drop-shadow-2xl">
            Aura
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1.5 }}
            className="text-[10px] uppercase tracking-[0.8em] font-light text-white/60">
            Studio Edition 2026
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 1 }}>
            <a href="#shop"
              className="inline-block mt-4 border border-white/40 text-white text-[9px] uppercase tracking-[0.5em] px-8 py-3.5 rounded-full hover:bg-white/10 transition backdrop-blur-sm">
              Explore the Collection
            </a>
          </motion.div>
        </div>
      </header>

      {/* ── WHAT IS MACRAMÉ ── */}
      <section id="about-macrame" className="py-48 px-10 bg-[#3E2C23] overflow-hidden relative">
        <motion.div animate={{ y: [0, -30, 0] }} transition={{ duration: 9, repeat: Infinity }}
          className="absolute left-10 top-10 w-48 h-48 border border-[#EADBC8]/20 rounded-full" />
        <motion.div animate={{ y: [0, 30, 0] }} transition={{ duration: 11, repeat: Infinity }}
          className="absolute right-10 bottom-10 w-64 h-64 border border-[#EADBC8]/10 rounded-full" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-12">
          <motion.p {...fadeUp} className="text-[10px] uppercase tracking-[0.8em] text-[#EADBC8]/60 font-bold">
            The Ancient Art
          </motion.p>
          <motion.h2 {...fadeUp}
            className="text-7xl md:text-8xl font-['Playfair_Display'] italic text-[#FDFBF7] leading-tight">
            What is <br /><span className="text-[#EADBC8]">Macramé?</span>
          </motion.h2>
          <motion.p {...fadeUp}
            className="text-[#EADBC8]/80 text-xl leading-relaxed font-light italic max-w-2xl mx-auto">
            Macramé is not just knotting. It is a conversation between two hands and a single thread — a language as
            old as the sea, born on the decks of Arabian sailors who braided excess rope into art so it wouldn't unravel.
          </motion.p>
          <motion.p {...fadeUp}
            className="text-[#EADBC8]/60 text-lg leading-relaxed font-light max-w-2xl mx-auto">
            Every knot holds a breath. Every fringe tells a story of patience. When you bring a macramé piece into
            your home, you are not buying decor — you are welcoming the hours, the quiet mornings, the meditative
            rhythm of someone who made it entirely by hand, for you.
          </motion.p>
          <motion.div {...fadeUp} className="flex flex-wrap justify-center gap-6 pt-6">
            {[
              { icon: "🪢", label: "Knotted by Hand" },
              { icon: "🌊", label: "Born from the Sea" },
              { icon: "🕊️", label: "A Meditative Art" },
              { icon: "🌿", label: "Always Organic" },
            ].map((tag) => (
              <span key={tag.label}
                className="flex items-center gap-2 border border-[#EADBC8]/30 text-[#EADBC8]/70 text-xs uppercase tracking-[0.3em] px-6 py-3 rounded-full hover:border-[#EADBC8]/60 transition">
                {tag.icon} {tag.label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STUDIO MUSES ── */}
      <section id="muses" className="py-60 px-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <motion.div {...fadeUp} className="md:w-1/2 space-y-12">
            <span className="text-[10px] uppercase tracking-[0.8em] text-stone-300 font-bold">Curated Series</span>
            <h2 className="text-8xl font-['Playfair_Display'] italic text-[#5C4033] leading-[0.8]">
              The <br />Studio <br />Muses.
            </h2>
            <p className="text-stone-400 max-w-sm text-lg italic font-light leading-relaxed">
              Our most requested treasures, reimagined through a lens of quiet luxury and intentional design.
            </p>
          </motion.div>

          <div className="md:w-1/2 relative h-[700px] w-full">
            <motion.div whileInView={{ y: [40, 0], opacity: [0, 1] }} transition={{ duration: 1.5 }}
              className="absolute top-0 right-0 w-[70%] aspect-[3/4] rounded-[5rem] overflow-hidden shadow-2xl z-10">
              <img src={wallHangingsImg} className="w-full h-full object-cover" alt="" />
              <p className="absolute bottom-3 left-0 right-0 text-center text-white/50 text-[9px] tracking-widest uppercase">✦ ai generated image</p>
            </motion.div>
            <motion.div whileInView={{ y: [-40, 0], opacity: [0, 1] }} transition={{ duration: 1.5, delay: 0.3 }}
              className="absolute bottom-0 left-0 w-[60%] aspect-square rounded-[4rem] overflow-hidden shadow-2xl z-20 border-[15px] border-white">
              <img src={weddingImg} className="w-full h-full object-cover" alt="" />
              <p className="absolute bottom-3 left-0 right-0 text-center text-white/50 text-[9px] tracking-widest uppercase">✦ ai generated image</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── BOUTIQUE PRODUCTS ── */}
      <section id="shop" className="py-48 px-10 bg-[#FDFBF7]">
        <div className="text-center mb-24">
          <p className="text-[10px] uppercase tracking-[0.6em] text-stone-400 mb-4">Our Boutique</p>
          <h2 className="text-7xl font-['Playfair_Display'] italic text-[#5C4033]">Handwoven Pieces</h2>
          <p className="text-stone-400 italic mt-4">Objects designed to slow down your space.</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16">
          {PRODUCTS.map((product) => (
            <motion.div key={product.id}
              whileHover={{ y: -8 }} transition={{ duration: 0.4 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}>
              <div className="rounded-[3rem] overflow-hidden shadow-lg relative">
                <img src={product.img}
                  className="w-full h-[340px] object-cover group-hover:scale-105 transition duration-700" alt={product.name} />
                {product.aiGenerated && (
                  <p className="absolute bottom-0 left-0 right-0 text-center bg-black/20 text-white/60 text-[8px] py-1.5 tracking-[0.25em] uppercase">
                    ✦ ai generated image
                  </p>
                )}
                <div className="absolute inset-0 bg-[#5C4033]/0 group-hover:bg-[#5C4033]/5 transition duration-500 rounded-[3rem]" />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-['Playfair_Display'] italic">{product.name}</h3>
                <p className="text-stone-400 text-sm italic mt-1">{product.motion}</p>
                <p className="mt-3 text-xl font-semibold text-[#5C4033]">{fmt(product.price)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="relative py-48 px-10 md:px-20 bg-[#F9F5EF] overflow-hidden">
        <motion.div animate={{ y: [0, -30, 0] }} transition={{ duration: 8, repeat: Infinity }}
          className="absolute left-20 top-20 w-32 h-32 border border-[#EADBC8] rounded-full opacity-40" />
        <motion.div animate={{ y: [0, 40, 0] }} transition={{ duration: 10, repeat: Infinity }}
          className="absolute right-24 bottom-20 w-40 h-40 border border-[#EADBC8] rounded-full opacity-30" />

        <div className="text-center mb-24">
          <p className="text-[10px] uppercase tracking-[0.6em] text-stone-400 mb-4">A Promise in Every Knot</p>
          <h2 className="text-6xl font-['Playfair_Display'] italic text-[#5C4033]">Why Our Pieces Feel Special</h2>
          <p className="text-stone-400 italic mt-4">Crafted slowly. Designed with intention. Made to bring calm into your space.</p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
          {[
            { icon: "🧵", title: "Handcrafted", desc: "Every knot is woven by hand, making each piece one of a kind." },
            { icon: "🌿", title: "Natural Materials", desc: "Organic cotton and sustainable fibres, always." },
            { icon: "✨", title: "Timeless Design", desc: "Minimal pieces designed to calm and inspire every space." },
          ].map((card) => (
            <motion.div key={card.title} whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(92,64,51,0.08)" }}
              transition={{ duration: 0.3 }}
              className="bg-white p-14 rounded-[3rem] text-center shadow-sm cursor-default">
              <div className="text-5xl mb-6">{card.icon}</div>
              <h3 className="text-2xl font-['Playfair_Display'] italic mb-4">{card.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CREATOR SECTION ── */}
      <section id="creator" className="py-48 px-10 bg-white overflow-hidden relative">
        <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute right-20 top-20 w-64 h-64 border border-[#EADBC8]/40 rounded-full" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <motion.div {...fadeUp} className="md:w-2/5 flex-shrink-0">
            <div className="relative w-full max-w-sm mx-auto">
              <div className="aspect-[3/4] rounded-[4rem] overflow-hidden bg-[#EAE2D9] flex flex-col items-center justify-center border-2 border-dashed border-[#EADBC8] shadow-xl">
                <span className="text-6xl mb-4">🪢</span>
                <p className="text-[#5C4033]/40 text-sm uppercase tracking-widest text-center px-8">
                  Your photo <br />coming soon
                </p>
              </div>
              <div className="absolute -bottom-5 -right-5 bg-[#5C4033] text-white text-[9px] uppercase tracking-[0.4em] px-5 py-3 rounded-full shadow-lg">
                The Maker
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="md:w-3/5 space-y-8">
            <span className="text-[10px] uppercase tracking-[0.8em] text-stone-300 font-bold">Behind the Knots</span>
            <h2 className="text-7xl font-['Playfair_Display'] italic text-[#5C4033] leading-tight">
              Made with <br /><span className="text-stone-300">love &</span> intention.
            </h2>
            <p className="text-stone-500 text-lg italic font-light leading-relaxed">
              Every piece you see here began as a quiet morning, a cup of tea, and a single strand of cotton.
              Woven Earth was born from a deep love for slowness — for making things with your hands in a world that moves too fast.
            </p>
            <p className="text-stone-400 leading-relaxed">
              Each creation takes hours of patient knotting. No machines. No shortcuts. Just hands, rope, and a whole
              lot of heart. When you order a piece, it is made especially for you — a little ritual wrapped in brown paper and sent with care.
            </p>
            <div className="flex flex-wrap gap-10 pt-4">
              {[
                { num: "200+", label: "Pieces Created" },
                { num: "100%", label: "Handmade" },
                { num: "♡", label: "Made with Love" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-['Playfair_Display'] italic text-[#5C4033]">{stat.num}</p>
                  <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PRODUCT POPUP ── */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] flex items-center justify-center p-6"
            onClick={() => setSelectedProduct(null)}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[3rem] max-w-4xl w-full overflow-hidden shadow-2xl grid md:grid-cols-2 relative">
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity }}
                className="absolute top-10 left-10 w-20 h-20 border border-[#EADBC8] rounded-full opacity-40" />
              <motion.div animate={{ y: [0, 25, 0] }} transition={{ duration: 7, repeat: Infinity }}
                className="absolute bottom-10 right-10 w-24 h-24 border border-[#EADBC8] rounded-full opacity-30" />

              <div className="h-[420px] md:h-full relative">
                <img src={selectedProduct.img} className="w-full h-full object-cover" alt={selectedProduct.name} />
                {selectedProduct.aiGenerated && (
                  <p className="absolute bottom-0 left-0 right-0 text-center bg-black/20 text-white/60 text-[8px] py-1.5 tracking-[0.25em] uppercase">
                    ✦ ai generated image
                  </p>
                )}
              </div>

              <div className="p-12 flex flex-col justify-center space-y-6">
                <h3 className="text-4xl font-['Playfair_Display'] italic text-[#5C4033]">{selectedProduct.name}</h3>
                <p className="uppercase text-xs tracking-[0.4em] text-stone-400">{selectedProduct.motion}</p>
                <p className="text-stone-500 leading-relaxed">{selectedProduct.story}</p>
                <p className="text-3xl font-['Playfair_Display'] italic text-[#5C4033]">{fmt(selectedProduct.price)}</p>
                <button onClick={() => addToCart(selectedProduct)}
                  className="bg-[#5C4033] text-white px-8 py-4 rounded-full uppercase text-sm tracking-wider hover:scale-105 transition shadow-lg">
                  Add to Bag
                </button>
                <button onClick={() => setSelectedProduct(null)} className="text-sm text-stone-400 underline">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CART DRAWER ── */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300] flex justify-end"
            onClick={() => setCartOpen(false)}>
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FDFBF7] w-full max-w-md h-full flex flex-col shadow-2xl">
              <div className="flex justify-between items-center px-8 py-8 border-b border-stone-100">
                <h3 className="text-2xl font-['Playfair_Display'] italic text-[#5C4033]">Your Bag</h3>
                <button onClick={() => setCartOpen(false)} className="text-stone-400 hover:text-stone-700 text-xl transition">✕</button>
              </div>

              <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="text-center mt-24 space-y-4">
                    <div className="text-5xl">🧺</div>
                    <p className="text-stone-400 italic">Your bag is empty.</p>
                    <button onClick={() => setCartOpen(false)}
                      className="text-xs uppercase tracking-widest text-[#5C4033] underline">
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div key={item.id} layout
                      className="flex items-center gap-4 border-b border-stone-100 pb-6">
                      <img src={item.img} className="w-16 h-16 object-cover rounded-2xl shadow-sm" alt={item.name} />
                      <div className="flex-1">
                        <p className="font-medium text-[#5C4033]">{item.name}</p>
                        <p className="text-xs text-stone-400 mt-0.5">{fmt(item.price)} × {item.qty}</p>
                        <p className="text-sm font-semibold text-[#5C4033] mt-1">{fmt(item.price * item.qty)}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)}
                        className="text-stone-300 hover:text-red-400 text-xs transition">Remove</button>
                    </motion.div>
                  ))
                )}
              </div>

              <div className="px-8 py-8 border-t border-stone-100 space-y-5 bg-white">
                <div className="flex justify-between items-center">
                  <p className="uppercase text-xs tracking-widest text-stone-400">Total</p>
                  <p className="text-2xl font-['Playfair_Display'] italic text-[#5C4033]">{fmt(cartTotal)}</p>
                </div>
                {!user && (
                  <p className="text-xs text-stone-400 italic text-center">
                    You'll be asked to sign in before checkout.
                  </p>
                )}
                <button onClick={handleCheckout} disabled={!cartItems.length}
                  className="w-full bg-[#5C4033] text-white py-4 rounded-full uppercase text-sm tracking-wider hover:scale-[1.02] transition shadow-lg disabled:opacity-40 disabled:cursor-not-allowed">
                  {user ? "Pay with Razorpay" : "Sign In & Checkout"}
                </button>
                <p className="text-center text-[10px] text-stone-300 uppercase tracking-widest">
                  Secure · UPI · Cards · NetBanking · Wallets
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── AUTH MODAL ── */}
      <AnimatePresence>
        {authOpen && <AuthModal onClose={() => setAuthOpen(false)} onAuth={(u) => setUser(u)} />}
      </AnimatePresence>

      {/* ── ORDER SUCCESS ── */}
      <AnimatePresence>
        {orderSuccess && (
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#5C4033] text-white px-10 py-5 rounded-full shadow-2xl z-[400] text-sm tracking-wider text-center whitespace-nowrap">
            🎉 Order placed! Payment ID: {orderSuccess}
            <button onClick={() => setOrderSuccess(null)} className="ml-4 opacity-60 hover:opacity-100">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── TOAST ── */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-10 right-10 bg-white border border-[#EADBC8] text-[#5C4033] px-6 py-3.5 rounded-2xl shadow-xl z-[400] text-sm">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── INSTAGRAM STRIP ── */}
      <section className="py-24 overflow-hidden">
        <p className="text-center text-[9px] uppercase tracking-[0.8em] text-stone-300 mb-10">As seen on Instagram</p>
        <motion.div className="flex gap-16 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 45, ease: "linear" }}>
          {[insta1, insta2, insta3, insta4, insta5, insta6,
            insta1, insta2, insta3, insta4, insta5, insta6].map((img, i) => (
            <div key={i} className="w-[340px] h-[340px] rounded-[3rem] overflow-hidden border-[12px] border-white shadow-xl flex-shrink-0 relative">
              <img src={img} className="w-full h-full object-cover" alt="" />
              <p className="absolute bottom-2 left-0 right-0 text-center text-white/40 text-[8px] tracking-widest uppercase">✦ ai generated</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto h-[700px] bg-[#3E2C23] rounded-[5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <div className="md:w-1/2">
            <img src={handsImg} className="w-full h-full object-cover grayscale opacity-40" alt="" />
          </div>
          <div className="md:w-1/2 flex flex-col justify-center items-center px-16 text-center space-y-10">
            <h2 className="text-6xl font-['Playfair_Display'] italic text-[#FDFBF7]">Stay within the weave</h2>
            <p className="text-[#EADBC8]/50 text-sm italic">New pieces, stories & studio updates. No noise, just texture.</p>
            <input placeholder="YOUR EMAIL ADDRESS"
              className="w-full max-w-sm border-b border-white/20 bg-transparent py-4 text-white text-sm outline-none placeholder:text-white/30 focus:border-white/40 transition" />
            <button className="bg-white text-[#3E2C23] px-10 py-4 rounded-full uppercase text-xs tracking-widest hover:scale-105 transition shadow-lg">
              Join the Studio
            </button>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-48 px-10 bg-[#FDFBF7]">
        <div className="text-center mb-24 space-y-6">
          <p className="text-[10px] uppercase tracking-[0.6em] text-stone-400">Homes Woven With Stories</p>
          <h2 className="text-7xl font-['Playfair_Display'] italic text-[#5C4033]">Loved by Our Community</h2>
          <p className="text-stone-400 italic">Real homes. Real stories. Real moments with Woven Earth.</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            { name: "Luna M.", text: "It feels like the piece was woven specifically for my spirit.", stars: 5 },
            { name: "Sloane R.", text: "The quality is museum-grade. I receive compliments every day.", stars: 5 },
            { name: "Aria W.", text: "Fast delivery and beautiful eco packaging. Truly luxurious.", stars: 5 },
          ].map((rev, i) => (
            <motion.div key={i} whileHover={{ y: -6 }} transition={{ duration: 0.3 }}
              className="bg-[#EAE2D9] p-14 rounded-[4rem] text-center shadow-lg">
              <p className="text-[#5C4033] text-lg mb-2">{"★".repeat(rev.stars)}</p>
              <p className="italic text-lg leading-relaxed">"{rev.text}"</p>
              <p className="mt-6 uppercase text-xs tracking-widest text-stone-500">— {rev.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#3E2C23] py-24 px-10 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="space-y-3 text-center md:text-left">
            <h4 className="text-4xl font-['Playfair_Display'] italic text-[#FDFBF7]">Woven Earth</h4>
            <p className="text-[#EADBC8]/40 text-xs uppercase tracking-widest">Handcrafted in India · Est. 2024</p>
          </div>
          <div className="flex gap-8 text-xs uppercase tracking-widest text-[#EADBC8]/50 hover:[&>span]:text-[#EADBC8] [&>span]:transition [&>span]:cursor-pointer">
            <span>Instagram</span>
            <span>Pinterest</span>
            <span>Contact</span>
          </div>
        </div>
        <p className="text-center text-[#EADBC8]/20 text-[10px] mt-16 uppercase tracking-widest">
          © 2026 Woven Earth. All rights reserved.
        </p>
      </footer>
    </div>
  );
}