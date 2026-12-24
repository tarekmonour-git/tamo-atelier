import { useEffect, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { COPY } from './i18n/copy';
import Header from './components/Header';
import Hero from './components/Hero';
import Facts from './components/Facts';
import Collection from './components/Collection';
import House from './components/House';
import Craft from './components/Craft';
import Service from './components/Service';
import Footer from './components/Footer';
import ProductSheet from './components/ProductSheet';
import SizeGuide from './components/SizeGuide';
import CartDrawer from './components/CartDrawer';

const readLang = () => {
  try { return localStorage.getItem('tamo_lang') || 'pt'; } catch { return 'pt'; }
};

export default function App() {
  const [lang, setLangState] = useState(readLang);
  const [sheet, setSheet] = useState(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const t = COPY[lang];

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem('tamo_lang', l); } catch { /* storage unavailable */ }
  };

  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-MZ' : 'en'; }, [lang]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -64 } });
    let raf;
    const tick = (time) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  const addToCart = ({ product, color, size }) => {
    setCart((c) => [...c, { key: `${product.id}-${color}-${size}-${Date.now()}`, product, color, size }]);
  };
  const closeSheet = useCallback(() => setSheet(null), []);

  return (
    <>
      <Header lang={lang} setLang={setLang} t={t} cartCount={cart.length} onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero t={t} />
        <Facts t={t} />
        <Collection lang={lang} t={t} onOpenProduct={(product, color) => setSheet({ product, color })} />
        <House lang={lang} t={t} />
        <Craft t={t} />
        <Service t={t} onSizeGuide={() => setGuideOpen(true)} />
      </main>
      <Footer t={t} lang={lang} />

      <ProductSheet open={sheet} lang={lang} t={t} onClose={closeSheet} onAdd={addToCart} onSizeGuide={() => setGuideOpen(true)} />
      <SizeGuide open={guideOpen} t={t} onClose={() => setGuideOpen(false)} />
      <CartDrawer open={cartOpen} items={cart} lang={lang} t={t} onClose={() => setCartOpen(false)} onRemove={(k) => setCart((c) => c.filter((i) => i.key !== k))} />
    </>
  );
}
