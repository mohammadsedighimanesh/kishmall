import { ArrowLeft, ArrowUpLeft, Check, ChevronLeft, Gem, Headphones, ShieldCheck, Sparkles, Star } from 'lucide-react'

const products = [
  { image: '/kishmall/1.png', name: 'بامب‌شل ویکتوریا سکرت', type: 'عطر زنانه', price: '۸٬۹۸۰٬۰۰۰' },
  { image: '/kishmall/2.png', name: 'ساواج دیور', type: 'عطر مردانه', price: '۱۲٬۴۵۰٬۰۰۰' },
  { image: '/kishmall/3.png', name: 'ویکتور جاکساف', type: 'ادوپرفیوم', price: '۶٬۷۹۰٬۰۰۰' },
]

export default function HomePage() {
  return <main className="kish-page" dir="rtl">
    <section className="kish-hero" id="home">
      <div className="kish-aurora kish-aurora-gold" /><div className="kish-aurora kish-aurora-blue" />
      <div className="kish-shell kish-hero-grid">
        <div className="kish-copy">
          <span className="kish-eyebrow"><Sparkles size={15}/> انتخابی برای متفاوت‌ها</span>
          <h1>لوکس بودن،<br/><em>یک انتخاب نیست؛</em><br/>یک امضاست.</h1>
          <p>منتخبی کمیاب از عطر، زیبایی و سبک زندگی؛ مستقیم از برندهای اصیل جهان تا جزیره‌ی کیش.</p>
          <div className="kish-actions">
            <a href="#products" className="kish-btn kish-btn-primary">کشف کالکشن <ArrowLeft size={18}/></a>
            <a href="#story" className="kish-btn kish-btn-ghost">داستان کیش‌مال</a>
          </div>
          <div className="kish-proof"><span className="kish-avatars"><i>K</i><i>M</i><i>+</i></span><span><b>بیش از ۱۲ هزار</b><small>تجربه خرید موفق</small></span><span className="kish-stars">★★★★★</span></div>
        </div>
        <div className="kish-stage" aria-label="عطر منتخب کوکو شنل">
          <div className="kish-orbit orbit-one"/><div className="kish-orbit orbit-two"/>
          <div className="kish-hero-card"><img src="/kishmall/4.png" alt="عطر کوکو شنل روی استند نورپردازی شده" /></div>
          <div className="kish-float-tag tag-top"><Gem size={17}/><span><small>اصالت تضمین‌شده</small>۱۰۰٪ اورجینال</span></div>
          <div className="kish-float-tag tag-bottom"><span><small>انتخاب سردبیر</small>COCO CHANEL</span><ArrowUpLeft size={18}/></div>
        </div>
      </div>
      <a className="kish-scroll" href="#products"><span/> برای کشف اسکرول کنید</a>
    </section>

    <section className="kish-products kish-shell" id="products">
      <div className="kish-section-head"><div><span>CURATED FOR YOU</span><h2>انتخاب‌های خاص این هفته</h2></div><a href="#all">مشاهده همه <ChevronLeft size={17}/></a></div>
      <div className="kish-product-grid">
        {products.map((product, i) => <article className="kish-product" key={product.name} style={{'--delay': `${i * 70}ms`} as React.CSSProperties}>
          <div className="kish-product-image"><img src={product.image} alt={product.name} loading="lazy"/><span>جدید</span><button aria-label={`افزودن ${product.name} به علاقه‌مندی‌ها`}>♡</button></div>
          <div className="kish-product-meta"><div><small>{product.type}</small><h3>{product.name}</h3></div><div className="kish-price"><b>{product.price}</b><small>تومان</small></div></div>
        </article>)}
      </div>
    </section>

    <section className="kish-story" id="story"><div className="kish-shell kish-story-grid">
      <div className="kish-story-art"><img src="/kishmall/6.png" alt="ماسک موی آرگان روی استند لوکس" loading="lazy"/><div className="kish-story-number">۰۱</div></div>
      <div className="kish-story-copy"><span className="kish-eyebrow"><Sparkles size={14}/> فراتر از یک فروشگاه</span><h2>هر محصول،<br/>یک <em>داستان واقعی</em> دارد.</h2><p>ما در کیش‌مال فقط محصول نمی‌فروشیم؛ برای هر انتخاب، اصالت، کیفیت و تجربه‌ای ماندگار را جست‌وجو می‌کنیم.</p>
        <ul><li><ShieldCheck/><span><b>ضمانت بی‌قیدوشرط اصالت</b><small>تأیید و کنترل چندمرحله‌ای تمام کالاها</small></span></li><li><Gem/><span><b>انتخاب‌های محدود و ارزشمند</b><small>کالکشن‌هایی که هر جایی پیدا نمی‌شوند</small></span></li><li><Headphones/><span><b>مشاوره اختصاصی خرید</b><small>همراهی واقعی، پیش و پس از انتخاب</small></span></li></ul>
        <a href="#about">بیشتر درباره ما <ArrowLeft size={18}/></a>
      </div>
    </div></section>

    <section className="kish-promise kish-shell"><div><Star/><span><b>ارسال سریع از جزیره</b><small>بسته‌بندی امن و لوکس</small></span></div><div><ShieldCheck/><span><b>تضمین اصالت</b><small>بازگشت وجه در صورت مغایرت</small></span></div><div><Check/><span><b>خرید آسوده</b><small>پشتیبانی تا رسیدن سفارش</small></span></div></section>
  </main>
}
