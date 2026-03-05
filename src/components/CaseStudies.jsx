import s from './CaseStudies.module.css'

const cases = [
  { title: 'متجر E-commerce إلكتروني', metric: '+30%', sub: 'زيادة المبيعات في 60 يوم', points: ['تطبيق استراتيجية Performance Advertising شاملة', 'تحسين مسار التحويل (Funnel Optimization)', 'عائد استثماري مستقر فوق الهدف المخطط'] },
  { title: 'منصة خدمات و SaaS', metric: '+100', sub: 'عميل مدفوع جديد شهرياً', points: ['100+ حملة مدارة بكفاءة عالية', 'توزيع استراتيجي للميزانيات', 'نمو مستمر وقابل للتنبؤ'] },
  { title: 'شركة في السوق الخليجي والمصري', metric: '500+', sub: 'متوسط عملاء نشطين', points: ['خبرة عميقة في الأسواق المحلية', 'فهم ثقافي وتسويقي للمنطقة', 'استراتيجيات مخصصة لكل سوق'] },
]

export default function CaseStudies() {
  return (
    <section id="case-studies" className={s.section}>
      <div className={s.wrap}>
        <div className={s.hdr}>
          <h2>نتائج حقيقية من عملائنا <span className={s.blue}>وتأثيرها المباشر</span></h2>
          <p>ألقِ نظرة على الأرقام التي ترويها قصصاً عن نمو حقيقي وشراكات ناجحة.</p>
        </div>
        <div className={s.grid}>
          {cases.map((c, i) => (
            <div key={i} className={s.card}>
              <div className={s.metric}>{c.metric}</div>
              <div className={s.sub}>{c.sub}</div>
              <h3>{c.title}</h3>
              <ul>
                {c.points.map((p, j) => (
                  <li key={j}>
                    <span className={s.checkIcon}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
