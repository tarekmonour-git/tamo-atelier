export default function Facts({ t }) {
  return (
    <section aria-label="TAMO" className="border-y border-ink/10">
      <ul className="mx-auto grid max-w-[1400px] gap-x-10 gap-y-3 px-5 py-6 text-[15px] text-ink/75 md:grid-cols-3 md:px-10">
        {t.facts.map((f) => (
          <li key={f} className="flex items-center gap-3">
            <span className="h-px w-6 bg-brass" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
    </section>
  );
}
