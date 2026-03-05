import s from './CTA.module.css'

export default function CTA() {
  return (
    <section className={s.section}>
      <div className={s.card}>
        <div className={s.giftIcon}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
        </div>
        <h2>هل أنت مستعد لبناء<br />نظام نمو يناسب طموحك؟</h2>
        <p>دعنا نحلل وضعك الحالي ونضع استراتيجية شاملة لنمو قابل للقياس والاستدامة. الـ Strategy Call الأولى مجانية بالكامل.</p>
        <a href="#contact" className={s.btn}>🔘 أستشاره مجانيه</a>
      </div>
    </section>
  )
}
