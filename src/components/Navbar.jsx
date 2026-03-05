import { useState, useEffect } from 'react'
import s from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav className={`${s.nav} ${scrolled ? s.scrolled : ''}`}>
      <a href="#" className={s.logo}>
        <span className={s.logoBox}>M</span>
        <span className={s.logoText}>Manar Agency</span>
      </a>

      <ul className={`${s.links} ${menuOpen ? s.open : ''}`}>
        {[['#services','الخدمات'],['#process','آلية العمل'],['#case-studies','دراسات الحالة'],['#testimonials','آراء العملاء']].map(([h,l]) => (
          <li key={h}><a href={h} onClick={() => setMenuOpen(false)}>{l}</a></li>
        ))}
      </ul>

      <a href="https://wa.me/201155619709?text=مرحبا" className={s.cta} target="_blank" rel="noopener noreferrer">
        {/* <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg> */}
    احجز استشاره مجانيه
        </a>

      <button className={s.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        <span/><span/><span/>
      </button>
    </nav>
  )
}
