import s from './Process.module.css'

const steps = [
  { num: 1, icon: '�', title: 'دراسة وتحليل', desc: 'تحليل عميق لحالتك الحالية ومنافسيك واحتياجات السوق لرسم خارطة الطريق الصحيحة.' },
  { num: 2, icon: '🎯', title: 'بناء الاستراتيجية', desc: 'تطوير استراتيجية شاملة متعددة المنصات تركز على الأهداف القابلة للقياس والمحققة فعلياً.' },
  { num: 3, icon: '🚀', title: 'التنفيذ والتشغيل', desc: 'تشغيل الحملات وإطلاق المحتوى والحملات الإعلانية بدقة وعناية واحترافية عالية.' },
  { num: 4, icon: '📈', title: 'المراقبة والتحسين', desc: 'مراقبة يومية للنتائج والبيانات مع تحسينات مستمرة لضمان أفضل عائد استثماري ممكن.' },
]

export default function Process() {
  return (
    <section id="process" className={s.section}>
      <div className={s.wrap}>
        <div className={s.hdr}>
          <h2>منهجيتنا في العمل<span className={s.blue}> واضحة وشفافة</span></h2>
          <p>عملية منظمة وقائمة على البيانات من البداية حتى الوصول للنتائج المطلوبة.</p>
        </div>
        {/* connector line */}
        <div className={s.stepsRow}>
          <div className={s.connector} />
          {steps.map((st, i) => (
            <div key={i} className={s.step}>
              <div className={s.circle}>
                <span className={s.num}>{st.num}</span>
                <span className={s.icon}>{st.icon}</span>
              </div>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
