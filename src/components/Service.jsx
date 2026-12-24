export default function Service({ t, onSizeGuide }) {
  return (
    <section id="atendimento" className="scroll-mt-16 border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
        <h2 className="font-display text-[40px] leading-none md:text-[56px]">{t.service.title}</h2>
        <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-4">
          {t.service.items.map(([k, v], i) => (
            <div key={k} className="border-t border-ink pt-5">
              <dt className="font-display text-[22px]">{k}</dt>
              <dd className="mt-3 text-[16px] leading-relaxed text-ink/75">
                {v}
                {i === 3 && (
                  <button onClick={onSizeGuide} className="mt-3 block min-h-11 underline underline-offset-4 decoration-ink/30 hover:decoration-ink">
                    {t.collection.sizeGuide}
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
