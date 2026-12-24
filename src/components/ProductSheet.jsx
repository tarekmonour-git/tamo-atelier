import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Garment from './Garment';
import { Swatches, formatPrice } from './Collection';
import { COLORWAYS, SIZES } from '../data/catalog';

export default function ProductSheet({ open, lang, t, onClose, onAdd, onSizeGuide }) {
  const product = open?.product;
  const [color, setColor] = useState(null);
  const [size, setSize] = useState(null);
  const [nudge, setNudge] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (open) { setColor(open.color); setSize(null); setNudge(false); setAdded(false); }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const add = () => {
    if (!size) { setNudge(true); return; }
    onAdd({ product, color, size });
    setAdded(true);
    setTimeout(onClose, 700);
  };

  return (
    <AnimatePresence>
      {product && color && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-ink/40" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center md:items-center">
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name[lang]}
            className="pointer-events-auto flex h-[92dvh] w-full flex-col bg-haze md:h-auto md:max-h-[88dvh] md:w-[min(960px,92vw)]"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex-1 overflow-y-auto">
              <div className="md:grid md:grid-cols-2">
                <div className="relative aspect-[4/5] bg-limestone/70 md:aspect-auto md:min-h-[560px]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div key={color} className="absolute inset-0 grid place-items-center p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <Garment type={product.garment} color={COLORWAYS[color]} className="h-full w-full" />
                    </motion.div>
                  </AnimatePresence>
                  <p className="absolute inset-x-6 bottom-4 text-[13px] text-ink/55">{t.collection.illustration}</p>
                </div>

                <div className="p-6 md:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-[32px] leading-tight">{product.name[lang]}</h2>
                    <button onClick={onClose} className="min-h-11 shrink-0 text-[15px] text-ink/60 hover:text-ink">{t.nav.close}</button>
                  </div>
                  <p className="mt-2 text-lg tabular-nums">{formatPrice(product.price)}</p>
                  <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-ink/75">{product.desc[lang]}</p>

                  <div className="mt-8">
                    <p className="text-[15px] text-ink/60">{t.collection.color}: <span className="text-ink">{COLORWAYS[color].name[lang]}</span></p>
                    <div className="mt-3"><Swatches product={product} active={color} onPick={setColor} lang={lang} size="lg" /></div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-baseline justify-between">
                      <p className={`text-[15px] transition-colors ${nudge && !size ? 'text-jacaranda font-medium' : 'text-ink/60'}`}>
                        {nudge && !size ? t.collection.chooseSize : t.collection.size}
                      </p>
                      <button onClick={onSizeGuide} className="min-h-11 text-[15px] underline underline-offset-4 decoration-ink/30 hover:decoration-ink">{t.collection.sizeGuide}</button>
                    </div>
                    <motion.div className="mt-2 grid grid-cols-5 gap-2" animate={nudge && !size ? { x: [0, -6, 6, -3, 0] } : {}} transition={{ duration: 0.35 }}>
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          aria-pressed={size === s}
                          className={`min-h-12 border text-[15px] transition-colors ${size === s ? 'border-ink bg-ink text-haze' : 'border-ink/20 hover:border-ink'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 border-t border-ink/10 bg-haze p-4 md:px-10 md:py-5">
              <button
                onClick={add}
                className="min-h-14 w-full bg-jacaranda text-[16px] font-medium text-haze transition-colors hover:bg-jacaranda-deep"
              >
                {added ? t.collection.added : t.collection.add}
              </button>
            </div>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
