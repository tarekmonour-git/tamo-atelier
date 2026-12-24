import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Wordmark from './Wordmark';

export default function Header({ lang, setLang, t, cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ['#colecao', t.nav.collection],
    ['#casa', t.nav.house],
    ['#tecido', t.nav.craft],
    ['#atendimento', t.nav.service],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-haze/85 backdrop-blur-md border-b border-ink/10">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="text-ink" aria-label="TAMO">
          <Wordmark className="h-[15px] w-auto md:h-[18px]" />
        </a>

        <nav className="hidden lg:flex gap-9 text-[15px]">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-ink/70 hover:text-ink transition-colors">{label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-3">
          <div className="flex text-sm" role="group" aria-label="Language">
            {['pt', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-11 min-w-11 px-2 transition-colors ${lang === l ? 'text-ink font-semibold' : 'text-ink/45 hover:text-ink'}`}
              >
                {l === 'pt' ? 'PT' : 'EN'}
              </button>
            ))}
          </div>
          <button onClick={onOpenCart} className="min-h-11 px-3 text-[15px] text-ink">
            {t.nav.bag}
            <motion.span key={cartCount} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="ml-1.5 inline-block tabular-nums text-jacaranda">
              ({cartCount})
            </motion.span>
          </button>
          <button onClick={() => setMenuOpen(true)} className="lg:hidden min-h-11 px-2 text-[15px]" aria-expanded={menuOpen}>
            {t.nav.menu}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink text-haze lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-16 items-center justify-between px-5">
              <Wordmark className="h-[15px] w-auto" />
              <button onClick={() => setMenuOpen(false)} className="min-h-11 px-2 text-[15px]">{t.nav.close}</button>
            </div>
            <nav className="mt-10 flex flex-col px-5">
              {links.map(([href, label], i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06 }}
                  className="font-display border-b border-haze/15 py-5 text-4xl"
                >
                  {label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
