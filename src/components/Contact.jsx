import { useState } from 'react'
import s from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', msg: '' })
  const ch = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = () => {
    const t = `مرحباً Manar Agency،\nاسمي: ${form.name}\nرقمي: ${form.phone}\n${form.msg}`
    window.open(`https://wa.me/201155619709?text=${encodeURIComponent(t)}`, '_blank')
  }

  return (
    <section id="contact" className={s.section}>
      <div className={s.wrap}>
        <div className={s.formCard}>
          <h3>احصل على خطة تسويق مجانية</h3>
          <div className={s.field}>
            <label>الاسم الكريم</label>
            <div className={s.inputWrap}>
              <input name="name" placeholder="أحمد محمود" value={form.name} onChange={ch} />
              <span className={s.inputIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
            </div>
          </div>
          <div className={s.field}>
            <label>رقم الجوال (يفضل واتساب)</label>
            <div className={s.inputWrap}>
              <input name="phone" placeholder="05X XXX XXXX" value={form.phone} onChange={ch} />
              <span className={s.inputIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2.68h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.71-.71a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 17.5z"/></svg>
              </span>
            </div>
          </div>
          <div className={s.field}>
            <label>نبذة عن النشاط التجاري والميزانية الشهرية المتوقعة</label>
            <div className={s.inputWrap}>
              <textarea name="msg" placeholder="متجر إلكتروني يبيع منتجات تجميل، الميزانية الشهرية للإعلانات $2000..." rows={4} value={form.msg} onChange={ch} />
              <span className={`${s.inputIcon} ${s.textareaIcon}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </span>
            </div>
          </div>
          <button className={s.waBtn} onClick={submit}>
            <svg viewBox="0 0 24 24" fill="white" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 2C6.477 2 2 6.477 2 12c0 1.846.497 3.573 1.362 5.063L2 22l5.09-1.333A9.946 9.946 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
            إرسال الطلب عبر واتساب
          </button>
        </div>

        <div className={s.info}>
          <h2>دعنا نبني<br /><span className={s.blue}>نظام نمو مخصص لك</span></h2>
          <p>تواصل معنا اليوم لنحصل على فهم عميق لعملك ونضع خطة استراتيجية مفصلة. سنتعاون معك من التخطيط حتى التنفيذ والقياس المستمر.</p>
        </div>
      </div>
    </section>
  )
}
