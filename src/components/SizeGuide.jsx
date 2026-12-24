import { motion, AnimatePresence } from 'framer-motion';
import { SIZE_CHART } from '../data/catalog';

function Table({ caption, cols, rows }) {
  return (
    <table className="mt-6 w-full text-left text-[15px] tabular-nums">
      <caption className="mb-2 text-left font-display text-[20px]">{caption}</caption>
      <thead>
        <tr className="border-b border-ink/20 text-ink/60">
          {cols.map((c) => <th key={c} scope="col" className="py-2 font-normal">{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]} className="border-b border-ink/10">
            {r.map((v, i) => i === 0 ? <th key={i} scope="row" className="py-3 font-medium">{v}</th> : <td key={i} className="py-3">{v}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function SizeGuide({ open, t, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-ink/40" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.sizeGuide.title}
            className="fixed inset-y-0 right-0 z-[60] flex h-[100dvh] w-full max-w-[520px] flex-col bg-haze"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex-1 overflow-y-auto p-6 md:p-10">
              <h2 className="font-display text-[34px]">{t.sizeGuide.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{t.sizeGuide.note}</p>
              <Table caption={t.sizeGuide.tops} cols={t.sizeGuide.topCols} rows={SIZE_CHART.tops} />
              <Table caption={t.sizeGuide.bottoms} cols={t.sizeGuide.bottomCols} rows={SIZE_CHART.bottoms} />
            </div>
            <div className="sticky bottom-0 border-t border-ink/10 p-4">
              <button onClick={onClose} className="min-h-12 w-full border border-ink text-[15px] hover:bg-ink hover:text-haze transition-colors">{t.sizeGuide.close}</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
