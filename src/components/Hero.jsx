import s from './Hero.module.css'

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.right}>
        <a href="#" className={s.badge}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          GROWTH IS NOT LUCK. IT'S STRATEGY.
        </a>
        <h1 className={s.title}>
          وكالة تسويق رقمي<br />
          متخصصة في نمو <span className={s.blue}>البراندات</span>
        </h1>
        <p className={s.sub}>
          نحوّل البيانات إلى قرارات. والإعلانات إلى مبيعات. والبراند إلى كيان قوي في السوق.
        </p>
        <div className={s.btns}>
          <a href="https://wa.me/201155619709?text=مرحبا" className={s.btnPrimary} target="_blank" rel="noopener noreferrer">  احجز استشاره مجانيه</a>
          <a href="#case-studies" className={s.btnSecondary}>شاهد حالات النجاح</a>
        </div>
      </div>

      <div className={s.left}>
        <div className={s.mockup}>
          {/* Chart card */}
          <div className={s.chartCard}>
            <div className={s.chartHeader}>
              <div className={s.chartDot} />
              <span className={s.chartLabel}>ROAS</span>
              <span className={s.chartVal}>4.5x</span>
            </div>
            <div className={s.bars}>
              {[40, 55, 45, 70, 60, 85, 75].map((h, i) => (
                <div key={i} className={s.bar} style={{ height: `${h}%`, opacity: i < 5 ? 0.4 + i * 0.1 : 1 }} />
              ))}
            </div>
            <div className={s.trendLine}>
              <svg viewBox="0 0 200 50" fill="none">
                <polyline points="0,40 30,30 60,35 90,20 120,25 160,10 200,5" stroke="#22c55e" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          {/* CPA badge */}
          <div className={s.cpaBadge}>
            <div className={s.cpaIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
            </div>
            <div>
              <div className={s.cpaLabel}>تخفيض التكلفة</div>
              <div className={s.cpaVal}>CPA 40%-</div>
            </div>
          </div>
          {/* Leads badge */}
          <div className={s.leadsBadge}>
            <div className={s.leadsIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div>
              <div className={s.leadsLabel}>عملاء محتملين</div>
              <div className={s.leadsVal}>10k+ شهرياً</div>
            </div>
          </div>
          {/* 320% badge */}
          <div className={s.roasBadge}>+320%</div>
        </div>
      </div>

      <div className={s.platforms}>
        <p className={s.platLabel}>منصات الإعلانات المعتمدة</p>
        <div className={s.platList}>
          {['Meta','Google','TikTok','LinkedIn','Snapchat'].map(p=>(
            <span key={p} className={s.platTag}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
