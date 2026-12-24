import { motion, AnimatePresence } from 'framer-motion';
import Garment from './Garment';
import { formatPrice } from './Collection';
import { COLORWAYS } from '../data/catalog';
import { BRAND_CONFIG, hasWhatsApp } from '../config/brand';

export default function CartDrawer({ open, items, lang, t, onClose, onRemove }) {
  const total = items.reduce((s, i) => s + i.product.price, 0);

  const checkout = () => {
    const lines = items.map((i) =>
      `- ${i.product.name[lang]} (${t.cart.color}: ${COLORWAYS[i.color].name[lang]}, ${t.cart.size}: ${i.size}) ${formatPrice(i.product.price)}`
    ).join('\n');
    const message = `${t.cart.orderHeader}\n\n${lines}\n\n${t.cart.subtotal}: ${formatPrice(total)}`;
    if (hasWhatsApp) {
      window.open(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    } else {
      window.location.href = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(t.cart.orderHeader)}&body=${encodeURIComponent(message)}`;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-ink/40" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t.cart.title}
            className="fixed inset-y-0 right-0 z-50 flex h-[100dvh] w-full max-w-[460px] flex-col bg-haze"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 items-center justify-between border-b border-ink/10 px-6">
              <h2 className="font-display text-[24px]">{t.cart.title}</h2>
              <button onClick={onClose} className="min-h-11 text-[15px] text-ink/60 hover:text-ink">{t.cart.close}</button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="py-16">
                  <p className="text-[17px] text-ink/70">{t.cart.empty}</p>
                  <a href="#colecao" onClick={onClose} className="mt-6 inline-flex min-h-12 items-center bg-jacaranda px-6 text-[15px] text-haze">{t.cart.emptyCta}</a>
                </div>
              ) : (
                <ul>
                  <AnimatePresence initial={false}>
                    {items.map((i) => (
                      <motion.li key={i.key} layout exit={{ opacity: 0, x: 40 }} className="flex gap-4 border-b border-ink/10 py-5">
                        <div className="h-24 w-20 shrink-0 bg-limestone/70 p-2">
                          <Garment type={i.product.garment} color={COLORWAYS[i.color]} className="h-full w-full" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <p className="font-display text-[18px] leading-tight">{i.product.name[lang]}</p>
                          <p className="mt-1 text-[14px] text-ink/60">{COLORWAYS[i.color].name[lang]}, {i.size}</p>
                          <div className="mt-auto flex items-baseline justify-between">
                            <span className="text-[15px] tabular-nums">{formatPrice(i.product.price)}</span>
                            <button onClick={() => onRemove(i.key)} className="min-h-11 text-[14px] text-ink/55 underline underline-offset-4 hover:text-ink">{t.cart.remove}</button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="sticky bottom-0 border-t border-ink/10 bg-haze p-6">
                <div className="flex justify-between text-[17px]">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums">{formatPrice(total)}</span>
                </div>
                <button onClick={checkout} className="mt-4 min-h-14 w-full bg-jacaranda text-[16px] font-medium text-haze transition-colors hover:bg-jacaranda-deep">
                  {hasWhatsApp ? t.cart.checkoutWa : t.cart.checkoutMail}
                </button>
                <p className="mt-3 text-[13px] leading-snug text-ink/55">{t.cart.note}</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
