import s from './About.module.css'
import companyImage from '../image.png'

export default function About() {
  return (
    <section id="about" className={s.section}>
      <div className={s.wrap}>
        <div className={s.content}>
          <h2>نحن <span className={s.blue}>Manar Agency،</span> وكالة تسويق رقمي محترفة</h2>
          <p>نحن متخصصون في Performance Marketing وإدارة الحملات متعددة المنصات. نعمل مع علامات تجارية تبحث عن نتائج حقيقية، لا مجرد انتشار مؤقت. نؤمن أن كل مشروع يمكنه النمو… إذا بُني على استراتيجية صحيحة.</p>
          <div className={s.feats}>
            <div className={s.feat}>
              <div className={s.featIcon} style={{ background: '#EEF2FF' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <div>
                <h4>قرارات مبنية على بيانات</h4>
                <p>كل استراتيجية تبنى على تحليلات دقيقة وبيانات حقيقية لضمان أفضل النتائج.</p>
              </div>
            </div>
            <div className={s.feat}>
              <div className={s.featIcon} style={{ background: '#F0FDF4' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
              </div>
              <div>
                <h4>تركيز على ROI</h4>
                <p>ليس عدد الإعجابات والمشاهدات، بل المبيعات والتحويلات الفعلية هي ما نركز عليه.</p>
              </div>
            </div>
          </div>
        </div>
        <div className={s.imgWrap}>
          <div className={s.blob} />
          <div className={s.imgCard}>
            <img src={companyImage} alt="Manar Agency" className={s.img} />
          </div>
        </div>
      </div>
    </section>
  )
}
