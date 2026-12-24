import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// A close-up of a cotton weave, drawn in SVG, that slowly shifts as you scroll.
function Weave() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const rows = Array.from({ length: 23 });
  return (
    <div ref={ref} className="relative aspect-[4/5] overflow-hidden bg-[#D9D2C3]">
      <motion.svg style={{ y }} viewBox="0 0 220 300" className="absolute -inset-[8%] h-[116%] w-[116%]" aria-hidden="true">
        {rows.map((_, r) =>
          Array.from({ length: 20 }).map((__, c) => {
            const x = c * 12 + 6;
            const y = r * 14 + 6;
            const tone = (r * 7 + c * 3) % 5 === 0 ? '#C9BFAC' : '#DDD5C6';
            return (
              <g key={`${r}-${c}`}>
                <ellipse cx={x - 2.6} cy={y} rx="3.1" ry="6.4" transform={`rotate(-26 ${x - 2.6} ${y})`} fill={tone} stroke="#B8AD98" strokeWidth="0.5" />
                <ellipse cx={x + 2.6} cy={y} rx="3.1" ry="6.4" transform={`rotate(26 ${x + 2.6} ${y})`} fill={tone} stroke="#B8AD98" strokeWidth="0.5" />
              </g>
            );
          })
        )}
      </motion.svg>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
    </div>
  );
}

export default function Craft({ t }) {
  return (
    <section id="tecido" className="mx-auto grid max-w-[1400px] scroll-mt-16 gap-12 px-5 py-20 md:grid-cols-12 md:items-center md:px-10 md:py-28">
      <div className="md:col-span-5"><Weave /></div>
      <div className="md:col-span-6 md:col-start-7">
        <h2 className="font-display text-[40px] leading-none md:text-[56px]">{t.craft.title}</h2>
        <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.7] text-ink/80">{t.craft.body}</p>
        <dl className="mt-10 border-t border-ink/10">
          {t.craft.specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-ink/10 py-4 text-[16px]">
              <dt className="text-ink/55">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
