import { useState } from 'react'
import s from './FAQ.module.css'

const faqs = [
  { q: 'هل تعملون مع جميع أنواع الأعمال؟', a: 'نعم، نحن نعمل مع متاجر إلكترونية، شركات الخدمات، تطبيقات الهاتف، العيادات والمزيد. أي عمل له عملاء محتملين يمكن أن نساعده على النمو.' },
  { q: 'ما هي الميزانية الإعلانية المناسبة للبدء؟', a: 'تختلف حسب نوع العمل والأهداف. عادة ننصح بالبدء بميزانية اختبار شهرية، ثم التوسع بناءً على النتائج والعائد على الاستثمار.' },
  { q: 'متى سأرى نتائج ملموسة؟', a: 'شهر إلى شهرين عادة ما يكفي لرؤية نتائج حقيقية وملموسة بعد تحليل البيانات وتحسين الحملات وفهم سلوك الجمهور.' },
  { q: 'كيف تختلفون عن الوكالات الأخرى؟', a: 'تركيزنا على البيانات والنتائج الفعلية (ROI) بدل الأرقام الجميلة على الورق، مع خبرة عميقة في أسواقنا المحلية.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className={s.section}>
      <div className={s.wrap}>
        <div className={s.hdr}>
          <h2>الأسئلة <span className={s.blue}>الشائعة</span></h2>
          <p>إجابات على أكثر الأسئلة التي يسألها عملاؤنا.</p>
        </div>
        <div className={s.list}>
          {faqs.map((f, i) => (
            <div key={i} className={`${s.item} ${open === i ? s.active : ''}`}>
              <button className={s.q} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <span className={s.icon}>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className={s.a}>{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
