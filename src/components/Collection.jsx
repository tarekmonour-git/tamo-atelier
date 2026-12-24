import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Garment from './Garment';
import { PRODUCTS, CATEGORIES, COLORWAYS } from '../data/catalog';
import { BRAND_CONFIG } from '../config/brand';

export const formatPrice = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${BRAND_CONFIG.currency}`;

function Swatches({ product, active, onPick, lang, size = 'sm' }) {
  const dim = size === 'sm' ? 'h-5 w-5' : 'h-8 w-8';
  return (
    <div className="flex gap-2" role="radiogroup">
      {product.colors.map((c) => (
        <button
          key={c}
          role="radio"
          aria-checked={active === c}
          aria-label={COLORWAYS[c].name[lang]}
          title={COLORWAYS[c].name[lang]}
          onClick={(e) => { e.stopPropagation(); onPick(c); }}
          className={`grid min-h-8 min-w-8 place-items-center`}
        >
          <span
            className={`${dim} rounded-full border transition-transform ${active === c ? 'scale-110 border-ink ring-1 ring-ink ring-offset-2 ring-offset-haze' : 'border-ink/20'}`}
            style={{ background: COLORWAYS[c].hex }}
          />
        </button>
      ))}
    </div>
  );
}

function Card({ product, lang, t, onOpen }) {
  const [color, setColor] = useState(product.colors[0]);
  return (
    <article className="group flex flex-col">
      <button onClick={() => onOpen(product, color)} className="relative block aspect-[4/5] overflow-hidden bg-limestone/70 text-left" aria-label={`${t.collection.details}: ${product.name[lang]}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={color}
            className="absolute inset-0 grid place-items-center p-8"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Garment type={product.garment} color={COLORWAYS[color]} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          </motion.div>
        </AnimatePresence>
      </button>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[21px] leading-tight">{product.name[lang]}</h3>
          <p className="mt-1 text-[15px] tabular-nums text-ink/70">{formatPrice(product.price)}</p>
        </div>
        <Swatches product={product} active={color} onPick={setColor} lang={lang} />
      </div>
    </article>
  );
}

export default function Collection({ lang, t, onOpenProduct }) {
  const [filter, setFilter] = useState('all');
  const shown = PRODUCTS.filter((p) => filter === 'all' || p.category === filter);

  return (
    <section id="colecao" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <h2 className="font-display text-[40px] leading-none md:col-span-6 md:text-[64px]">{t.collection.title}</h2>
        <p className="max-w-[44ch] text-[17px] leading-relaxed text-ink/75 md:col-span-5 md:col-start-8">{t.collection.intro}</p>
      </div>

      <div className="mt-10 flex gap-1 overflow-x-auto border-b border-ink/10 [scrollbar-width:none]" role="tablist">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={`relative min-h-12 shrink-0 px-4 text-[15px] transition-colors ${filter === c.id ? 'text-ink' : 'text-ink/50 hover:text-ink'}`}
          >
            {c[lang]}
            {filter === c.id && <motion.span layoutId="tab-line" className="absolute inset-x-4 -bottom-px h-[2px] bg-jacaranda" />}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <Card product={p} lang={lang} t={t} onOpen={onOpenProduct} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export { Swatches };
