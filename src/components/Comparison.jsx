import s from './Comparison.module.css'

const rows = [
  { f: 'قرارات مبنية على بيانات', manar: true, others: false },
  { f: 'تركيز على ROI الفعلي', manar: true, others: false },
  { f: 'خبرة في السوق المصري والخليجي', manar: true, others: false },
  { f: 'شراكة حقيقية للنمو', manar: true, others: false },
  { f: 'أفضل سعر مع أفضل جودة', manar: true, others: false },
]

const Check = () => <span className={s.check}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
const Cross = () => <span className={s.cross}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg></span>

export default function Comparison() {
  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={s.hdr}>
          <h2>لماذا تختار <span className={s.blue}>Manar Agency؟</span></h2>
          <p>نحن متخصصون في Performance Marketing مع خبرة عملية في الأسواق المصرية والخليجية، وشراكتنا معك ليست مجرد خدمة بل رحلة نمو حقيقية.</p>
        </div>
        <div className={s.tableWrap}>
          <table>
            <thead>
              <tr>
                <th className={s.featureTh}>الميزة</th>
                <th className={s.meTh}>Manar Agency</th>
                <th className={s.agTh}>الوكالات الأخرى</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td className={s.featureTd}>{r.f}</td>
                  <td className={s.center}>{r.manar ? <Check /> : <Cross />}</td>
                  <td className={s.center}>{r.others ? <Check /> : <Cross />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
