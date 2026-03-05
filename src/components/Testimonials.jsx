import s from './Testimonials.module.css'

const list = [
  { text: '"Manar Agency تفهم السوق المصري حقاً. بعد 3 أشهر من الشراكة، تضاعفت عمليات المبيعات لدينا بشكل ملموس وحقيقي. أفضل استثمار قمنا به."', name: 'أحمد علي', role: 'مؤسس متجر إلكتروني', letter: 'أ', color: '#2563EB' },
  { text: '"الفريق احترافي جداً في التعامل مع الحملات متعددة المنصات. النتائج تتحدث عن نفسها - عائد استثماري حقيقي وليس مجرد أرقام جميلة على الورق."', name: 'فاطمة محمود', role: 'مديرة تسويق SaaS', letter: 'ف', color: '#7c3aed' },
  { text: '"التزامهم بالشفافية والتواصل المستمر يجعلهم مختلفين عن باقي الوكالات. نحن نشعر أن نموّنا أولويتهم الحقيقية وليس فقط عقد الخدمة."', name: 'محمد سالم', role: 'صاحب شركة خدمات رقمية', letter: 'م', color: '#0891b2' },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className={s.section}>
      <div className={s.wrap}>
        <div className={s.hdr}>
          <h2>عملاؤنا يثقون <span className={s.blue}>بنا لسبب وجيه</span></h2>
          <p>آراء من عملاء حققوا نمواً حقيقياً وملموساً معنا وينصحون الآخرين بالعمل معنا.</p>
        </div>
        <div className={s.grid}>
          {list.map((t, i) => (
            <div key={i} className={s.card}>
              <div className={s.quote}>❝❝</div>
              <div className={s.stars}>★★★★★</div>
              <p className={s.text}>{t.text}</p>
              <div className={s.author}>
                <div className={s.avatar} style={{ background: t.color }}>{t.letter}</div>
                <div>
                  <div className={s.name}>{t.name}</div>
                  <div className={s.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
