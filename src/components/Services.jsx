import s from './Services.module.css'

const services = [
  { icon: '📱', title: 'Performance Advertising', desc: 'إدارة كاملة للحملات على Meta و Google و TikTok و Snapchat و LinkedIn و X من التخطيط حتى التحسين وتحقيق أفضل عائد استثماري.', color: '#EEF2FF', iconColor: '#2563EB', border: '#c7d7fc' },
  { icon: '📝', title: 'Social Media & Content', desc: 'بناء هوية رقمية قوية فيروسية مع استراتيجيات محتوى مدروسة وتصاميم وكرييتفات عالية التحويل.', color: '#FEF2F2', iconColor: '#ef4444', border: '#fecaca' },
  { icon: '🎨', title: 'Branding & Creative', desc: 'هوية بصرية متكاملة وشاملة، Brand Guidelines احترافية، وCompany Profile يعكس قيم العلامة التجارية.', color: '#F0FDF4', iconColor: '#16a34a', border: '#bbf7d0' },
  { icon: '🌐', title: 'Web & Conversion', desc: 'Landing Pages عالية التحويل، مواقع احترافية، تحسين تجربة المستخدم وتتبع التحويلات بدقة.', color: '#F5F3FF', iconColor: '#7c3aed', border: '#ddd6fe' },
]

export default function Services() {
  return (
    <section id="services" className={s.section}>
      <div className={s.wrap}>
        <div className={s.hdr}>
          <h2>خدماتنا المتكاملة<span className={s.blue}> لبناء نمو قابل للقياس</span></h2>
          <p>نحن لا نقدم حملات عشوائية؛ قرارات مبنية على بيانات وتركيز على ROI الفعلي هو ما يميزنا.</p>
        </div>
        <div className={s.grid}>
          {services.map((sv, i) => (
            <div key={i} className={s.card} style={{ background: sv.color, borderColor: sv.border }}>
              <div className={s.iconWrap} style={{ background: '#fff', border: `1px solid ${sv.border}` }}>
                <span style={{ fontSize: '1.4rem' }}>{sv.icon}</span>
              </div>
              <h3>{sv.title}</h3>
              <p>{sv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
