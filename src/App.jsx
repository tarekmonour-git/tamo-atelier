import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { tamoData } from './data/tamoData';
import Lenis from 'lenis';
import { ShoppingBag, X, Plus, Minus, ArrowUpRight, ShieldCheck, Truck, RotateCcw, ChevronRight, MessageCircle } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(() => {
    return !sessionStorage.getItem('tamo_visited');
  });
  const [lang, setLang] = useState('en');
  const [contactOpen, setContactOpen] = useState(false);
  const [activeModel, setActiveModel] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoCycle, setIsAutoCycle] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [activeImageIndices, setActiveImageIndices] = useState({});
  const [sizeUnit, setSizeUnit] = useState('cm');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const modelY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const t = tamoData.i18n[lang] || tamoData.i18n.en;

// Compute category counts based on filtered products
const teesCount = tamoData.drop001.filter(item => item.category === 'tees').length;
const polosCount = tamoData.drop001.filter(item => item.category === 'polos').length;
const pantsCount = tamoData.drop001.filter(item => item.category === 'pants').length;
const setsCount = tamoData.drop001.filter(item => item.category === 'sets').length;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Preload Hero Images
  useEffect(() => {
    tamoData.hero.models.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        const newIndex = (activeModel - 1 + tamoData.hero.models.length) % tamoData.hero.models.length;
        setDirection(-1);
        setActiveModel(newIndex);
        setIsAutoCycle(false);
      } else if (e.key === 'ArrowRight') {
        const newIndex = (activeModel + 1) % tamoData.hero.models.length;
        setDirection(1);
        setActiveModel(newIndex);
        setIsAutoCycle(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModel]);

  // Hero model auto-cycle timer
  useEffect(() => {
    if (!isAutoCycle) return;
    const interval = setInterval(() => {
      setDirection(1);
      setActiveModel((prev) => (prev + 1) % tamoData.hero.models.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoCycle]);

  // Body scroll lock
  useEffect(() => {
    if (quickViewProduct || cartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [quickViewProduct, cartOpen]);

  const addToCart = (product, size) => {
    const chosenSize = size || selectedSizes[product.id] || product.sizes[0];
    const newItem = { ...product, cartId: `${product.id}-${chosenSize}-${Date.now()}`, selectedSize: chosenSize };
    setCartItems(prev => [...prev, newItem]);

    if (quickViewProduct) {
      setAddedFeedback(true);
      setTimeout(() => {
        setAddedFeedback(false);
        setQuickViewProduct(null);
        setCartOpen(true);
      }, 800);
    } else {
      setCartOpen(true);
    }
  };

  const removeFromCart = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  const openWhatsAppCheckout = () => {
    const itemsList = cartItems.map(i => `• ${i.name} (${t.cart.size}: ${i.selectedSize}) - ${i.price} ${tamoData.brand.currency}`).join('\n');
    const header = lang === 'pt' ? '*NOVO PEDIDO TAMO STORE*' : '*NEW ORDER FROM TAMO STORE*';
    const message = `${header}\n\n${itemsList}\n\n*Total:* ${cartTotal} ${tamoData.brand.currency}\n\nMaputo Studio Delivery.`;
    window.open(`https://wa.me/${tamoData.brand.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader
            onComplete={() => {
              sessionStorage.setItem('tamo_visited', 'true');
              setLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      <div className="bg-[#F5F2ED] text-[#0B0B0B] min-h-screen selection:bg-[#8B0D1A] selection:text-[#F5F2ED] relative bg-grid-pattern">

        {/* 1. CLEAN FIXED NAVBAR (DESKTOP & MOBILE) */}
        <header className="fixed top-0 inset-x-0 z-50 h-16 lg:h-20 bg-[#F5F2ED]/90 backdrop-blur-md border-b border-black/8 px-3 sm:px-4 md:px-12 flex justify-between items-center gap-2 text-[#0B0B0B]">
          <a href="#" className="flex items-center gap-3 group min-h-[44px] min-w-[44px]">
            <img src="/assets/brand/tamo-wordmark.svg" alt="TAMO" className="h-5 lg:h-6 w-auto" />
          </a>

          <nav className="hidden lg:flex gap-10 font-mono text-xs tracking-[0.2em] uppercase font-semibold">
            <a href="#drop" className="hover:text-[#8B0D1A] transition-colors">{t.nav.drop}</a>
            <a href="#manifesto" className="hover:text-[#8B0D1A] transition-colors">{t.nav.manifesto}</a>
            <a href="#craft" className="hover:text-[#8B0D1A] transition-colors">{t.nav.craft}</a>
            <a href="#lookbook" className="hover:text-[#8B0D1A] transition-colors">{t.nav.lookbook}</a>
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Bilingual Switcher EN | PT with strict brand Crimson #8B0D1A */}
            <div className="flex border border-black/15 rounded-full overflow-hidden p-0.5 font-mono text-[11px] md:text-xs font-bold bg-black/5">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 md:px-3 py-1.5 rounded-full transition-all min-h-[36px] min-w-[36px] flex items-center justify-center ${lang === 'en' ? 'bg-[#8B0D1A] text-[#F5F2ED]' : 'text-[#0B0B0B] hover:text-[#8B0D1A]'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('pt')}
                className={`px-2.5 md:px-3 py-1.5 rounded-full transition-all min-h-[36px] min-w-[36px] flex items-center justify-center ${lang === 'pt' ? 'bg-[#8B0D1A] text-[#F5F2ED]' : 'text-[#0B0B0B] hover:text-[#8B0D1A]'}`}
              >
                PT
              </button>
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 md:gap-3 bg-[#0B0B0B] text-[#F5F2ED] px-4 md:px-5 py-2.5 rounded-full hover:bg-[#8B0D1A] transition-colors min-h-[44px] whitespace-nowrap shrink-0 shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="font-mono text-[11px] md:text-xs tracking-wider whitespace-nowrap shrink-0">BAG ({cartItems.length})</span>
            </button>
          </div>
        </header>

        <main>
          {/* 2. DESKTOP HERO (lg: >= 1024px) & 3. MOBILE HERO (< 1024px) */}

          {/* DESKTOP HERO */}
          <section ref={heroRef} className="hidden lg:flex min-h-screen pt-24 pb-10 px-10 xl:px-16 flex-col justify-between relative overflow-hidden">
            {/* Zone A: Top Band - Normal Flow, z-20 */}
            <div className="z-20 w-full flex justify-between items-center font-mono text-xs tracking-[0.25em] text-[#8B0D1A] font-semibold mb-4">
              <div>• MAPUTO — MOZAMBIQUE / EST. 2026</div>
              <div>COLLECTION 001</div>
            </div>

            {/* Zone B: Upper-Middle Backdrop - z-10 */}
            <div className="absolute top-[22%] inset-x-0 flex items-center justify-center pointer-events-none select-none z-10 overflow-hidden">
              <motion.div style={{ x: wordmarkX }} className="w-[100vw] px-6 opacity-95">
                <img src="/assets/brand/tamo-wordmark.svg" alt="TAMO Backdrop" className="w-full max-h-[26vh] object-contain text-[#0B0B0B]" />
              </motion.div>
            </div>

            {/* Center Model Cutout - z-20, pointer-events-none */}
            <motion.div
              style={{ y: modelY }}
              className="absolute inset-0 z-20 flex items-end justify-center pointer-events-none"
            >
              <motion.div
                className="relative h-[80vh] max-h-[760px] w-full max-w-5xl flex items-end justify-center pointer-events-auto touch-pan-y cursor-grab active:cursor-grabbing"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset }) => {
                  const swipe = offset.x;
                  if (swipe < -50) {
                    setDirection(1);
                    setActiveModel((prev) => (prev + 1) % tamoData.hero.models.length);
                    setIsAutoCycle(false);
                  } else if (swipe > 50) {
                    setDirection(-1);
                    setActiveModel((prev) => (prev - 1 + tamoData.hero.models.length) % tamoData.hero.models.length);
                    setIsAutoCycle(false);
                  }
                }}
              >
                <AnimatePresence mode="sync" custom={direction}>
                  <motion.img
                    key={activeModel}
                    src={tamoData.hero.models[activeModel]}
                    alt={`Model ${activeModel + 1}`}
                    custom={direction}
                    initial={(dir) => ({ opacity: 0, y: 24, x: dir * 18, scale: 0.97, filter: "blur(8px)" })}
                    animate={{
                      opacity: 1,
                      y: 0,
                      x: 0,
                      scale: 1,
                      filter: "blur(0px) contrast(1.06) saturate(0.84) brightness(0.98) sepia(0.07)",
                      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                    }}
                    exit={(dir) => ({ opacity: 0, y: -16, x: -dir * 18, scale: 1.03, filter: "blur(6px)", transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } })}
                    className="absolute bottom-0 h-[80vh] max-h-[760px] w-auto object-contain object-bottom studio-hero-model drop-shadow-[0_18px_28px_rgba(11,11,11,0.16)] pointer-events-none select-none"
                  />
                </AnimatePresence>
                {/* Grounded Studio Floor Shadow */}
                <div className="absolute bottom-2 inset-x-1/4 h-12 studio-floor-shadow rounded-full blur-md pointer-events-none z-0"></div>
              </motion.div>
            </motion.div>

            {/* Zone C: Bottom Row - Normal Flow, z-30 */}
            <div className="z-30 mt-auto flex items-end justify-between gap-8 pt-6">
              {/* Bottom-Left (max-w-[38%]) */}
              <div className="max-w-[38%]">
                <div className="inline-block bg-[#8B0D1A] text-[#F5F2ED] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] uppercase mb-4 shadow-sm">
                  {t.hero.badge}
                </div>
                <h1 className="text-6xl xl:text-7xl font-display font-bold tracking-tight text-[#0B0B0B] leading-[0.9] mb-6">
                  {t.hero.headline}
                </h1>
                <div className="flex items-center gap-4">
                  <a
                    href="#drop"
                    className="px-6 py-4 bg-[#0B0B0B] text-[#F5F2ED] font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#8B0D1A] transition-all flex items-center justify-center gap-2 group shadow-md whitespace-nowrap"
                  >
                    <span>{t.hero.shop}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="#lookbook"
                    className="px-6 py-4 border border-[#0B0B0B] text-[#0B0B0B] font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#0B0B0B] hover:text-[#F5F2ED] transition-all whitespace-nowrap text-center"
                  >
                    {t.hero.lookbook}
                  </a>
                </div>
              </div>

              {/* Bottom-Right (mr-20, shifted cleanly left of contact bubble with >= 32px space) */}
              <div className="mr-20 flex flex-col gap-2 bg-[#0B0B0B]/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-[#F5F2ED]/15 shadow-2xl">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#F5F2ED]/60 tracking-widest uppercase font-semibold">LOOK:</span>
                    <span className="font-mono text-xs text-[#8B0D1A] font-bold">0{activeModel + 1} / 0{tamoData.hero.models.length}</span>
                  </div>
                  <button
                    onClick={() => setIsAutoCycle(!isAutoCycle)}
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                      isAutoCycle ? 'border-[#8B0D1A] text-[#8B0D1A] bg-[#8B0D1A]/10' : 'border-[#F5F2ED]/20 text-[#F5F2ED]/40 hover:text-[#F5F2ED]'
                    }`}
                  >
                    {isAutoCycle ? 'AUTO' : 'PAUSED'}
                  </button>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  {tamoData.hero.models.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDirection(idx > activeModel ? 1 : -1);
                        setActiveModel(idx);
                        setIsAutoCycle(false);
                      }}
                      className={`px-2.5 py-1 rounded transition-all ${
                        activeModel === idx
                          ? 'bg-[#8B0D1A] text-[#F5F2ED] font-bold shadow'
                          : 'text-[#F5F2ED]/60 hover:text-[#F5F2ED] bg-[#F5F2ED]/5'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="w-full bg-[#F5F2ED]/10 h-1 rounded-full overflow-hidden mt-1">
                  <motion.div
                    className="h-full bg-[#8B0D1A]"
                    initial={false}
                    animate={{ width: `${((activeModel + 1) / tamoData.hero.models.length) * 100}%` }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* MOBILE HERO (< 1024px) */}
          <section className="flex flex-col lg:hidden pt-20 pb-10 px-5 gap-5">
            {/* 1. Eyebrow */}
            <div className="font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-[#8B0D1A] font-semibold">
              • MAPUTO — MOZAMBIQUE / EST. 2026
            </div>

            {/* 2. Wordmark */}
            <div className="w-full">
              <img src="/assets/brand/tamo-wordmark.svg" alt="TAMO" className="w-full h-auto block text-[#0B0B0B]" />
            </div>

            {/* 3. Unobstructed Model Stage */}
            <div
              className="relative w-full h-[360px] sm:h-[420px] flex items-end justify-center overflow-hidden bg-transparent touch-pan-y cursor-grab active:cursor-grabbing mt-2"
              onTouchStart={(e) => {
                // simple touch handling or framer motion drag
              }}
            >
              <AnimatePresence mode="sync" custom={direction}>
                <motion.img
                  key={activeModel}
                  src={tamoData.hero.models[activeModel]}
                  alt={`Model ${activeModel + 1}`}
                  custom={direction}
                  initial={(dir) => ({ opacity: 0, y: 20, filter: "blur(6px)" })}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px) contrast(1.06) saturate(0.84) brightness(0.98) sepia(0.07)", transition: { duration: 0.5 } }}
                  exit={(dir) => ({ opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.5 } })}
                  className="absolute bottom-0 h-full w-full object-contain object-bottom studio-hero-model drop-shadow-[0_12px_24px_rgba(11,11,11,0.14)] pointer-events-none select-none"
                />
              </AnimatePresence>
              <div className="absolute bottom-0 inset-x-1/4 h-8 studio-floor-shadow rounded-full blur-sm pointer-events-none"></div>
            </div>

            {/* 4. Look Switcher (Normal Flow) */}
            <div className="w-full flex flex-col gap-2 bg-[#0B0B0B] text-[#F5F2ED] px-4 py-3 rounded-xl border border-white/10 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-white/60 tracking-widest uppercase font-semibold">LOOK:</span>
                  <span className="font-mono text-xs text-[#8B0D1A] font-bold">0{activeModel + 1} / 0{tamoData.hero.models.length}</span>
                </div>
                <button
                  onClick={() => setIsAutoCycle(!isAutoCycle)}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                    isAutoCycle ? 'border-[#8B0D1A] text-[#8B0D1A] bg-[#8B0D1A]/10' : 'border-white/20 text-white/40 hover:text-white'
                  }`}
                >
                  {isAutoCycle ? 'AUTO' : 'PAUSED'}
                </button>
              </div>

              <div className="flex items-center justify-between font-mono text-xs">
                {tamoData.hero.models.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > activeModel ? 1 : -1);
                      setActiveModel(idx);
                      setIsAutoCycle(false);
                    }}
                    className={`px-3 py-1 rounded transition-all ${
                      activeModel === idx
                        ? 'bg-[#8B0D1A] text-[#F5F2ED] font-bold shadow'
                        : 'text-white/60 hover:text-white bg-white/5'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>

              <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden mt-1">
                <motion.div
                  className="h-full bg-[#8B0D1A]"
                  initial={false}
                  animate={{ width: `${((activeModel + 1) / tamoData.hero.models.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {/* 5. Editorial Copy & Buttons (Normal Flow) */}
            <div className="w-full flex flex-col pt-2">
              <div className="inline-block bg-[#8B0D1A] text-[#F5F2ED] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] uppercase mb-3 self-start shadow-sm">
                {t.hero.badge}
              </div>
              <h1 className="text-4xl font-display font-black tracking-tight text-[#0B0B0B] mb-5 leading-none">
                {t.hero.headline}
              </h1>
              <div className="grid grid-cols-2 gap-3 w-full">
                <a
                  href="#drop"
                  className="py-3.5 bg-[#0B0B0B] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold text-center hover:bg-[#8B0D1A] transition-all flex items-center justify-center gap-1.5 shadow-md whitespace-nowrap"
                >
                  <span>SHOP DROP 001</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#lookbook"
                  className="py-3.5 border border-[#0B0B0B] text-[#0B0B0B] font-mono text-xs uppercase tracking-widest font-semibold text-center hover:bg-[#0B0B0B] hover:text-[#F5F2ED] transition-all whitespace-nowrap"
                >
                  LOOKBOOK
                </a>
              </div>
            </div>
          </section>

          {/* DARK MANIFESTO BAND */}
          <section id="manifesto" className="bg-[#0B0B0B] text-[#F5F2ED] py-28 px-6 md:px-12 relative overflow-hidden bg-grid-pattern-dark">
            <div className="max-w-6xl mx-auto text-center relative z-10">
              <div className="w-16 h-1 bg-[#8B0D1A] mx-auto mb-8"></div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#8B0D1A] font-bold block mb-4">{t.manifesto.label}</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-tight max-w-5xl mx-auto mb-10">
                {t.manifesto.title}
              </h2>
              <p className="font-sans text-lg md:text-xl text-[#F5F2ED]/70 max-w-3xl mx-auto leading-relaxed font-light">
                {t.manifesto.body}
              </p>
            </div>
          </section>

          {/* DROP 001 GRID SECTION */}
          <section id="drop" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-[#0B0B0B]/10 pb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#8B0D1A] font-bold block mb-2">Featured Release</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight">DROP 001 COLLECTION</h2>
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#0B0B0B]/60 mt-4 md:mt-0">
                {tamoData.drop001.length} Items / {t.drop.count}
              </p>
            </div>

            {/* Bilingual Category Filter Bar */}
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 pb-2 sm:border-b sm:border-[#0B0B0B]/20">
                {/* English tabs */}
                <div className="flex flex-col sm:flex-1">
                  <p className="text-[9px] font-mono uppercase tracking-widest text-[#8B0D1A] font-bold sm:mb-2 sm:pr-2">EN</p>
                  <div>
                    <button
                      className={filterCategory === 'all' || !filterCategory
                        ? 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'
                        : 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'}
                      onClick={() => setFilterCategory('all')}
                    >
                      ALL {tamoData.drop001.length > 0 ? `(${tamoData.drop001.length})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'tees'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('tees')}
                    >
                      T-SHIRTS {teesCount > 0 ? `(${teesCount})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'polos'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('polos')}
                    >
                      POLOS & SHIRTS {polosCount > 0 ? `(${polosCount})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'pants'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('pants')}
                    >
                      PANTS & CARGOS {pantsCount > 0 ? `(${pantsCount})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'sets'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('sets')}
                    >
                      CO-ORD SETS {setsCount > 0 ? `(${setsCount})` : ''}
                    </button>
                  </div>
                </div>

                {/* Portuguese tabs */}
                <div className="flex flex-col sm:flex sm:ml-6 sm:pt-1">
                  <p className="text-[9px] font-mono uppercase tracking-widest text-[#8B0D1A] font-bold sm:mb-2 sm:pr-2">PT</p>
                  <div>
                    <button
                      className={filterCategory === 'all' || !filterCategory
                        ? 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'
                        : 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'}
                      onClick={() => setFilterCategory('all')}
                    >
                      TODOS {tamoData.drop001.length > 0 ? `(${tamoData.drop001.length})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'tees'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('tees')}
                    >
                      CAMISETAS {teesCount > 0 ? `(${teesCount})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'polos'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('polos')}
                    >
                      POLOS & CAMISAS {polosCount > 0 ? `(${polosCount})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'pants'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('pants')}
                    >
                      CALÇAS & CARGOS {pantsCount > 0 ? `(${pantsCount})` : ''}
                    </button>
                    <button
                      className={filterCategory === 'sets'
                        ? 'flex-1 rounded bg-[#8B0D1A] text-[#F5F2ED] text-[9px] font-mono uppercase tracking-widest'
                        : 'flex-1 rounded bg-transparent border border-[#0B0B0B]/20 text-[9px] font-mono text-[#0B0B0B] uppercase tracking-widest hover:bg-[#8B0D1A] hover:text-[#F5F2ED] transition-all'}
                      onClick={() => setFilterCategory('sets')}
                    >
                      CONJUNTOS {setsCount > 0 ? `(${setsCount})` : ''}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {tamoData.drop001
                .filter(item => filterCategory === 'all' || filterCategory === item.category)
                .map((item) => {
                const activeImgIdx = activeImageIndices[item.id] || 0;
                return (
                  <div key={item.id} className="group h-full flex flex-col bg-white/40 border border-[#0B0B0B]/10 p-4 transition-all hover:border-[#0B0B0B]/30 hover:shadow-xl">
                    {/* Product Image Card */}
                    <div
                      onClick={() => setQuickViewProduct(item)}
                      className="relative aspect-[3/4] bg-[#E8E4DD] mb-5 overflow-hidden cursor-pointer shadow-sm group-hover:shadow-md transition-all duration-500"
                    >
                      <img
                        src={item.images[activeImgIdx]}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Secondary image dots */}
                      {item.images.length > 1 && (
                        <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                          {item.images.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveImageIndices(prev => ({ ...prev, [item.id]: idx }));
                              }}
                              className={`w-2 h-2 rounded-full transition-all ${activeImgIdx === idx ? 'bg-[#8B0D1A] w-4' : 'bg-black/30 hover:bg-black/60'}`}
                            />
                          ))}
                        </div>
                      )}

                      <div className="absolute top-4 right-4 bg-[#0B0B0B] text-[#F5F2ED] font-mono text-[10px] tracking-widest uppercase px-2.5 py-1">
                        {item.id} / {tamoData.drop001.length}
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-center text-white">
                        <span className="font-mono text-xs tracking-widest uppercase">Quick View</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* 4. PRODUCT CARD REDESIGN (Luxury Vertical Hierarchy) */}
                    <div className="flex flex-col mb-4">
                      {/* 1. Product Title */}
                      <h3 className="font-display font-black text-lg sm:text-xl tracking-tight text-[#0B0B0B] leading-snug group-hover:text-[#8B0D1A] transition-colors">
                        {item.name}
                      </h3>
                      {/* 2. Product Subtitle */}
                      <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 mt-1 uppercase">
                        {item.subtitle}
                      </p>
                      {/* 3. Prominent Price Row on Own Dedicated Line */}
                      <div className="mt-3 pt-3 border-t border-black/10 flex items-baseline gap-1.5">
                        <span className="font-mono text-2xl sm:text-[26px] font-black tracking-tight text-[#8B0D1A]">
                          {item.price.toLocaleString()}
                        </span>
                        <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#0B0B0B]/70 uppercase">
                          {tamoData.brand.currency}
                        </span>
                      </div>
                    </div>

                    {/* 4. Size Selector (S M L XL) + Full-Width ADD TO BAG button */}
                    <div className="mt-auto pt-3 border-t border-[#0B0B0B]/10 flex flex-col gap-3">
                      <div className="flex gap-1.5">
                        {item.sizes.map((size) => {
                          const currentSelected = selectedSizes[item.id] || item.sizes[0];
                          const isSelected = currentSelected === size;
                          return (
                            <button
                              key={size}
                              onClick={() => setSelectedSizes(prev => ({ ...prev, [item.id]: size }))}
                              className={`flex-1 py-1.5 font-mono text-xs font-bold transition-all border ${
                                isSelected
                                  ? 'bg-[#0B0B0B] text-[#F5F2ED] border-[#0B0B0B]'
                                  : 'bg-transparent border-[#0B0B0B]/20 hover:border-[#0B0B0B]'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => addToCart(item, selectedSizes[item.id])}
                        className="w-full py-3 bg-[#0B0B0B] text-[#F5F2ED] font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#8B0D1A] transition-all flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{t.drop.add}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* CRAFT & PACKAGING SECTION */}
          <section id="craft" className="py-28 px-6 md:px-12 bg-[#0B0B0B] text-[#F5F2ED] relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#8B0D1A] font-bold block mb-4">{t.craft.label}</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-8 leading-none">
                  {t.craft.title}
                </h2>
                <p className="font-sans text-[#F5F2ED]/80 text-lg leading-relaxed mb-8 font-light">
                  {t.craft.body}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                  <div className="border border-[#F5F2ED]/20 p-6">
                    <ShieldCheck className="w-6 h-6 text-[#8B0D1A] mb-3" />
                    <div className="font-bold uppercase tracking-wider mb-2">220+ GSM Heavyweight</div>
                    <p className="text-[#F5F2ED]/60 font-sans text-xs">Dense, premium hand-feel guaranteed to hold structure through repeated wears.</p>
                  </div>
                  <div className="border border-[#F5F2ED]/20 p-6">
                    <Truck className="w-6 h-6 text-[#8B0D1A] mb-3" />
                    <div className="font-bold uppercase tracking-wider mb-2">Maputo Express</div>
                    <p className="text-[#F5F2ED]/60 font-sans text-xs">Direct courier delivery across Maputo and nationwide Mozambique.</p>
                  </div>
                  <div className="border border-[#F5F2ED]/20 p-6">
                    <RotateCcw className="w-6 h-6 text-[#8B0D1A] mb-3" />
                    <div className="font-bold uppercase tracking-wider mb-2">Easy Exchanges</div>
                    <p className="text-[#F5F2ED]/60 font-sans text-xs">Hassle-free size exchanges within 7 days of delivery.</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] bg-[#1A1A1A] border border-[#F5F2ED]/20 overflow-hidden relative">
                  <img
                    src={tamoData.drop001[0].images[0]}
                    alt="Craft Detail"
                    className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end font-mono">
                    <div>
                      <div className="text-xs uppercase text-[#8B0D1A] font-bold">Signature Packaging</div>
                      <div className="text-lg font-display font-bold">Frosted Matte Zip-Lock Enclosure</div>
                    </div>
                    <span className="text-xs text-[#F5F2ED]/60">01 / SPEC</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* LOOKBOOK / EDITORIAL GALLERY */}
          <section id="lookbook" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#8B0D1A] font-bold block mb-3">MAPUTO — MOZAMBIQUE</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">LOOKBOOK 2026</h2>
              <p className="font-sans text-[#0B0B0B]/70">Captured on location in Maputo. Raw brutalism meets refined street utility.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
              {/* LOOK 01 */}
              <div className="md:col-span-8 md:row-span-2 relative overflow-hidden group rounded-sm shadow-md bg-[#E8E4DD]">
                <img
                  src={tamoData.drop001[3].images[0]}
                  alt="Look 01"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 text-white">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-bold mb-1">LOOK 01 — ARCHITECTURAL BAGGY DENIM</span>
                  <h3 className="font-display font-bold text-3xl">RAW BRUTALIST DRAPE</h3>
                </div>
              </div>

              {/* LOOK 02 */}
              <div className="md:col-span-4 md:row-span-1 relative overflow-hidden group rounded-sm shadow-md bg-[#E8E4DD]">
                <img
                  src={tamoData.drop001[1].images[0]}
                  alt="Look 02"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-bold">LOOK 02</span>
                  <h3 className="font-display font-bold text-xl">{tamoData.drop001[1].name}</h3>
                </div>
              </div>

              {/* LOOK 03 */}
              <div className="md:col-span-4 md:row-span-1 relative overflow-hidden group rounded-sm shadow-md bg-[#E8E4DD]">
                <img
                  src={tamoData.drop001[2].images[0]}
                  alt="Look 03"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-bold">LOOK 03</span>
                  <h3 className="font-display font-bold text-xl">{tamoData.drop001[2].name}</h3>
                </div>
              </div>

              {/* LOOK 04 */}
              <div className="md:col-span-6 md:row-span-1 relative overflow-hidden group rounded-sm shadow-md bg-[#E8E4DD]">
                <img
                  src={tamoData.drop001[4].images[0]}
                  alt="Look 04"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-bold">LOOK 04</span>
                  <h3 className="font-display font-bold text-xl">{tamoData.drop001[4].name}</h3>
                </div>
              </div>

              {/* LOOK 05 */}
              <div className="md:col-span-6 md:row-span-1 relative overflow-hidden group rounded-sm shadow-md bg-[#E8E4DD]">
                <img
                  src={tamoData.drop001[11].images[0]}
                  alt="Look 05"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-bold">LOOK 05</span>
                  <h3 className="font-display font-bold text-xl">{tamoData.drop001[11].name}</h3>
                </div>
              </div>
            </div>
          </section>

          {/* OVERSIZED FOOTER */}
          <footer className="bg-[#0B0B0B] text-[#F5F2ED] py-28 px-6 md:px-12 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="w-full mb-12 select-none px-4 opacity-95">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 120" fill="none" className="w-full h-auto" aria-label="TAMO">
                  <rect x="0" y="0" width="124" height="22" fill="#F5F2ED" />
                  <rect x="49" y="30" width="26" height="90" fill="#F5F2ED" />
                  <polygon points="194,0 222,0 278,120 250,120 208,28 166,120 138,120" fill="#F5F2ED" />
                  <polygon points="184,98 252,98 260,120 175,120" fill="#F5F2ED" />
                  <polygon points="306,0 334,0 383,74 432,0 460,0 460,120 434,120 434,42 393,102 373,102 332,42 332,120 306,120" fill="#F5F2ED" />
                  <path d="M551 0H530C506 0 492 14 492 38V82C492 106 506 120 530 120H551V98H532C521 98 516 92 516 80V40C516 28 521 22 532 22H551V0Z" fill="#F5F2ED" />
                  <path d="M561 0H582C606 0 620 14 620 38V82C620 106 606 120 582 120H561V98H580C591 98 596 92 596 80V40C596 28 591 22 580 22H561V0Z" fill="#F5F2ED" />
                </svg>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-[#F5F2ED]/10 pt-16 font-mono text-xs">
                <div>
                  <div className="font-bold text-sm tracking-widest mb-4 text-[#8B0D1A]">{t.footer.studio}</div>
                  <p className="text-[#F5F2ED]/60 leading-relaxed font-sans text-sm">
                    Maputo, Mozambique.<br/>
                    Architectural streetwear engineered for the modern urban landscape.
                  </p>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-widest mb-4">{t.footer.nav}</div>
                  <ul className="space-y-2 text-[#F5F2ED]/60">
                    <li><a href="#drop" className="hover:text-[#F5F2ED]">{t.nav.drop}</a></li>
                    <li><a href="#manifesto" className="hover:text-[#F5F2ED]">{t.nav.manifesto}</a></li>
                    <li><a href="#craft" className="hover:text-[#F5F2ED]">{t.nav.craft}</a></li>
                    <li><a href="#lookbook" className="hover:text-[#F5F2ED]">{t.nav.lookbook}</a></li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-widest mb-4">{t.footer.contact}</div>
                  <p className="text-[#F5F2ED]/60 mb-2">WhatsApp Orders:</p>
                  <a href={`https://wa.me/${tamoData.brand.whatsappNumber}`} target="_blank" rel="noreferrer" className="text-sm font-bold text-[#F5F2ED] hover:text-[#8B0D1A]">
                    {tamoData.brand.whatsappNumber}
                  </a>
                </div>

                <div>
                  <div className="font-bold uppercase tracking-widest mb-4">{t.footer.newsletter}</div>
                  <div className="flex border-b border-[#F5F2ED]/40 pb-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="bg-transparent border-none outline-none text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 w-full font-sans text-sm"
                    />
                    <button className="text-[#8B0D1A] font-bold uppercase tracking-widest">Join</button>
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-8 border-t border-[#F5F2ED]/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-[#F5F2ED]/40 tracking-widest">
                <div>{t.footer.rights}</div>
                <div className="mt-4 md:mt-0 flex gap-6">
                  <span>MAPUTO — MOZAMBIQUE</span>
                  <span>COLLECTION 001</span>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* 5. FLOATING WATER-DROP CONTACT BUBBLE */}
      <div className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 z-40 flex flex-col items-end">
        <AnimatePresence>
          {contactOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="mb-4 bg-[#0B0B0B] text-[#F5F2ED] p-6 rounded-2xl border border-[#F5F2ED]/25 shadow-2xl w-80 font-mono text-xs relative overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4 border-b border-[#F5F2ED]/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#8B0D1A] animate-ping" />
                  <span className="font-bold uppercase tracking-wider">{t.contact.title}</span>
                </div>
                <button onClick={() => setContactOpen(false)} className="text-[#F5F2ED]/60 hover:text-[#F5F2ED]">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[#F5F2ED]/70 font-sans text-xs mb-4">
                {lang === 'pt'
                  ? 'Atendimento directo via WhatsApp do Estúdio TAMO em Maputo.'
                  : 'Direct WhatsApp support from TAMO Studio Maputo.'}
              </p>

              <div className="mb-4 text-[11px] text-[#F5F2ED]/60">
                <span className="block font-bold text-[#F5F2ED]">{t.contact.hours}:</span>
                <span>{tamoData.brand.studioHours}</span>
              </div>

              <a
                href={`https://wa.me/${tamoData.brand.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-[#8B0D1A] text-[#F5F2ED] flex items-center justify-center gap-2 font-bold uppercase tracking-wider hover:bg-white hover:text-[#0B0B0B] transition-colors rounded-lg shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.chat}</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setContactOpen(!contactOpen)}
          animate={{
            borderRadius: [
              "60% 40% 30% 70% / 60% 30% 70% 40%",
              "30% 60% 70% 30% / 50% 60% 30% 60%",
              "60% 40% 30% 70% / 60% 30% 70% 40%"
            ],
            y: [0, -6, 0]
          }}
          transition={{
            borderRadius: { repeat: Infinity, duration: 6, ease: "easeInOut" },
            y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
          }}
          className="relative w-12 h-12 lg:w-14 lg:h-14 water-drop-bubble text-[#F5F2ED] flex items-center justify-center shadow-[0_12px_32px_rgba(11,11,11,0.35)] hover:scale-110 transition-transform cursor-pointer border border-[#F5F2ED]/30 overflow-hidden"
          title="Maputo Studio / WhatsApp"
        >
          <div className="absolute top-1 left-2 w-5 h-2.5 bg-gradient-to-b from-white/60 to-transparent rounded-full rotate-[-30deg] pointer-events-none" />
          <span className="absolute top-2.5 right-2.5 w-3 h-3 bg-[#8B0D1A] rounded-full border-2 border-[#0B0B0B] z-10">
            <span className="absolute inset-0 bg-[#8B0D1A] rounded-full animate-ping opacity-75" />
          </span>
          <MessageCircle className="w-6 h-6 text-[#F5F2ED] z-10" />
        </motion.button>
      </div>

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl h-[92dvh] sm:h-auto sm:max-h-[90dvh] bg-[#121212] text-[#F5F2ED] rounded-t-2xl sm:rounded-2xl flex flex-col lg:grid lg:grid-cols-2 overflow-hidden"
            >
              {/* Mobile: sticky close button at top-right */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-3 right-3 z-30 w-10 h-10 bg-[#0B0B0B] text-[#F5F2ED] flex items-center justify-center hover:bg-[#8B0D1A] transition-colors rounded-full border border-[#F5F2ED]/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full md:aspect-auto bg-[#0B0B0B] overflow-hidden group">
                <motion.img
                  src={quickViewProduct.images[activeImageIndices[quickViewProduct.id] || 0]}
                  alt={quickViewProduct.name}
                  className="w-full h-[36vh] max-h-[300px] object-contain group-hover:scale-110 cursor-zoom-in"
                  initial={{ filter: 'blur(10px)', opacity: 0 }}
                  animate={{ filter: 'blur(0px)', opacity: 1 }}
                />

                {quickViewProduct.images.length > 1 && (
                  <div className="absolute bottom-6 left-6 flex gap-2 z-20">
                    {quickViewProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndices(prev => ({ ...prev, [quickViewProduct.id]: idx }))}
                        className={`w-12 h-16 border-2 transition-all overflow-hidden ${
                          (activeImageIndices[quickViewProduct.id] || 0) === idx ? 'border-[#8B0D1A] scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} className="w-full h-full object-cover" alt="" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="absolute top-6 left-6 bg-[#8B0D1A] text-white font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1 font-bold">
                  {t.hero.badge}
                </div>
              </div>

              {/* Mobile: single scrollable column; Desktop: 2-column grid */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain -webkit-overflow-scrolling: touch px-4 pb-6 sm:p-8">
                <div className="mb-auto">
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#8B0D1A] font-bold block mb-3">
                    {quickViewProduct.subtitle}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight mb-3 leading-tight">
                    {quickViewProduct.name}
                  </h2>
                  <div className="font-mono text-xl font-bold text-[#F5F2ED] mb-4 flex items-baseline gap-2">
                    {quickViewProduct.price.toLocaleString()} <span className="text-xs text-[#F5F2ED]/50 tracking-widest">{tamoData.brand.currency}</span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F2ED]/40 font-bold mb-2">Description</h4>
                      <p className="font-sans text-[#F5F2ED]/70 text-sm leading-relaxed">
                        {quickViewProduct.details}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="border border-[#F5F2ED]/10 p-2 rounded-sm bg-white/5">
                        <span className="block font-mono text-[8px] uppercase tracking-widest text-[#F5F2ED]/30 mb-1">Textile</span>
                        <span className="text-[10px] font-medium">220+ GSM Heavyweight Combed Cotton</span>
                      </div>
                      <div className="border border-[#F5F2ED]/10 p-2 rounded-sm bg-white/5">
                        <span className="block font-mono text-[8px] uppercase tracking-widest text-[#F5F2ED]/30 mb-1">Fit</span>
                        <span className="text-[10px] font-medium">Boxy Architectural Fit, Pre-shrunk</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sticky bottom action bar on mobile */}
                <div className="shrink-0 border-t border-white/10 bg-[#121212] p-4 flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-mono text-[#8B0D1A] uppercase tracking-widest">Size:</span>
                    <span className="font-mono font-bold text-[#F5F2ED]">{selectedSizes[quickViewProduct.id] || quickViewProduct.sizes[0]}</span>
                  </div>
                  <button
                    onClick={() => addToCart(quickViewProduct, selectedSizes[quickViewProduct.id])}
                    disabled={addedFeedback}
                    className="flex-1 py-3 bg-[#8B0D1A] text-[#F5F2ED] font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#C7151F] transition-all flex items-center justify-center gap-2 shadow-lg w-full"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag — {quickViewProduct.price.toLocaleString()} {tamoData.brand.currency}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CART SLIDE-OUT DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-[#F5F2ED] text-[#0B0B0B] z-[90] p-6 md:p-8 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center pb-6 border-b border-[#0B0B0B]/10">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-display font-bold text-xl tracking-tight">{t.cart.title} ({cartItems.length})</span>
                </div>
                <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-[#0B0B0B]/5 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#0B0B0B]/50 mb-4">{t.cart.empty}</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="px-6 py-3 bg-[#0B0B0B] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-bold"
                    >
                      {t.cart.explore}
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.cartId} className="flex gap-4 p-4 bg-white border border-[#0B0B0B]/10 items-center">
                      <div className="w-16 h-20 bg-[#E8E4DD] flex-shrink-0">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-display font-bold text-base">{item.name}</h4>
                        <p className="font-mono text-xs text-[#0B0B0B]/60 uppercase">{t.cart.size}: {item.selectedSize}</p>
                        <p className="font-mono text-xs font-bold text-[#8B0D1A] mt-1">{item.price.toLocaleString()} {tamoData.brand.currency}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-[#0B0B0B]/40 hover:text-[#8B0D1A] p-2 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="pt-6 border-t border-[#0B0B0B]/10">
                  <div className="flex justify-between items-center mb-6 font-mono">
                    <span className="text-xs uppercase tracking-widest text-[#0B0B0B]/60">{t.cart.subtotal}</span>
                    <span className="font-bold text-xl text-[#8B0D1A]">{cartTotal.toLocaleString()} {tamoData.brand.currency}</span>
                  </div>
                  <button
                    onClick={openWhatsAppCheckout}
                    className="w-full py-4 bg-[#8B0D1A] text-[#F5F2ED] font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#0B0B0B] transition-colors flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>{t.cart.checkout}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
