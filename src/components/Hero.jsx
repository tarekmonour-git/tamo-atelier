import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import PetalField from './PetalField';

export default function Hero({ t }) {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 639px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-10 pt-24 md:px-10 md:pb-14">
      <PetalField background className="pointer-events-none absolute inset-0 h-full w-full" />
      <p className="relative text-[15px] text-ink/60">{t.hero.place}</p>

      <motion.div
        className="relative mt-6 md:mt-10"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <PetalField stacked={narrow} className="block w-full" />
      </motion.div>

      <div className="relative mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
        <motion.h1
          className="font-display text-[44px] leading-[1.02] tracking-[-0.01em] md:col-span-6 md:text-[76px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {t.hero.title}
        </motion.h1>
        <motion.div
          className="md:col-span-5 md:col-start-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <p className="max-w-[42ch] text-[17px] leading-relaxed text-ink/75">{t.hero.body}</p>
          <a
            href="#colecao"
            className="mt-6 inline-flex min-h-12 items-center bg-jacaranda px-7 text-[15px] font-medium text-haze transition-colors hover:bg-jacaranda-deep"
          >
            {t.hero.cta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
