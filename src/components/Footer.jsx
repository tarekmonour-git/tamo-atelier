import Wordmark from './Wordmark';
import { BRAND_CONFIG, hasWhatsApp, contactHref } from '../config/brand';

export default function Footer({ t, lang }) {
  const subject = lang === 'pt' ? 'Quero ser avisado da próxima coleção' : 'Notify me about the next collection';
  return (
    <footer className="bg-ink text-haze">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-[34ch] font-display text-[28px] leading-snug">{t.footer.about}</p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-[15px] text-haze/55">{t.footer.contact}</h3>
            <a href={contactHref} className="mt-3 block min-h-11 py-2 text-[16px] hover:text-[#C9BCE6]">
              {hasWhatsApp ? `WhatsApp +${BRAND_CONFIG.whatsappNumber}` : BRAND_CONFIG.email}
            </a>
            <h3 className="mt-8 text-[15px] text-haze/55">{t.footer.follow}</h3>
            <ul className="mt-2">
              {Object.entries(BRAND_CONFIG.socials).map(([name, href]) => (
                <li key={name}><a href={href} target="_blank" rel="noreferrer" className="block min-h-11 py-2 text-[16px] capitalize hover:text-[#C9BCE6]">{name === 'tiktok' ? 'TikTok' : name}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-[15px] text-haze/55">{t.footer.waitlist}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-haze/80">{t.footer.waitlistBody}</p>
            <a href={`mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(subject)}`} className="mt-5 inline-flex min-h-12 items-center border border-haze/40 px-5 text-[15px] hover:border-haze">{t.footer.waitlistCta}</a>
          </div>
        </div>
        <Wordmark className="mt-20 w-full text-haze/90" />
        <p className="mt-6 text-[13px] text-haze/45">{t.footer.rights}</p>
      </div>
    </footer>
  );
}
