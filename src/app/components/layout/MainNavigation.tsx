import { useState } from 'react'
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'

export function MainNavigation() {
  const [open, setOpen] = useState(false)
  return <header className="kish-nav" dir="rtl"><nav className="kish-shell">
    <a className="kish-logo" href={import.meta.env.BASE_URL}><span>KM</span><div><b>KISHMALL</b><small>جزیره‌ی انتخاب‌های خاص</small></div></a>
    <div className={`kish-links ${open ? 'is-open' : ''}`}><button className="kish-close" onClick={()=>setOpen(false)} aria-label="بستن منو"><X/></button><a href="#home">خانه</a><a href="#products">فروشگاه</a><a href="#products">برندها</a><a href="#story">درباره ما</a><a href="#contact">تماس</a></div>
    <div className="kish-tools"><button aria-label="جستجو"><Search/></button><button aria-label="حساب کاربری"><UserRound/></button><button aria-label="سبد خرید" className="kish-bag"><ShoppingBag/><i>۲</i></button><button className="kish-menu" onClick={()=>setOpen(true)} aria-label="باز کردن منو"><Menu/></button></div>
  </nav></header>
}
