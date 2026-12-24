import { motion } from 'framer-motion';
import { HOUSE_LINES } from '../data/catalog';

export default function House({ lang, t }) {
  return (
    <section id="casa" className="scroll-mt-16 bg-ink text-haze">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-4">
          <h2 className="font-display text-[40px] leading-none md:text-[56px]">{t.house.title}</h2>
          <p className="mt-6 max-w-[36ch] text-[17px] leading-relaxed text-haze/70">{t.house.intro}</p>
        </div>
        <ul className="md:col-span-7 md:col-start-6">
          {HOUSE_LINES.map((line, i) => (
            <motion.li
              key={line.en}
              className="flex items-baseline justify-between gap-6 border-b border-haze/15 py-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
            >
              <span className={`font-display text-[30px] leading-none md:text-[44px] ${line.now ? 'text-haze' : 'text-haze/40'}`}>{line[lang]}</span>
              <span className={`shrink-0 text-[14px] ${line.now ? 'text-[#C9BCE6]' : 'text-haze/40'}`}>{line.now ? t.house.now : t.house.soon}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
