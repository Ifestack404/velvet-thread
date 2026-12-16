import { useEffect, useMemo, useState } from 'react'
import {
  Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Card, CardContent,
  CardDescription, CardFooter, CardHeader, CardTitle, Carousel, Checkbox, DropdownMenu,
  Input, Label, Pagination, Progress, RadioGroup, Select, Separator, Skeleton,
  Slider, Switch, Table, Tabs, Textarea, Tooltip,
} from './components/ui/index.jsx'

export const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const SEED = [
  { id: 1, name: 'Scarlet Slip Dress', cat: 'Women', price: 48500, old: 62000, img: img('photo-1595777457583-95e059d581b8'), tag: 'Bestseller', rating: 4.9, colors: ['Scarlet', 'Black', 'Champagne'] },
  { id: 2, name: 'Oversized Denim Jacket', cat: 'Men', price: 39800, old: 52000, img: img('photo-1591047139829-d91aecb6caea'), tag: 'New', rating: 4.8, colors: ['Indigo', 'Washed black'] },
  { id: 3, name: 'Essential White Tee — 3 Pack', cat: 'Men', price: 18500, old: 24000, img: img('photo-1521572163474-6864f9cf17ab'), tag: 'Bestseller', rating: 4.9, colors: ['White', 'Black', 'Grey'] },
  { id: 4, name: 'Slim Indigo Jeans', cat: 'Men', price: 34200, old: null, img: img('photo-1542272604-787c3835535d'), tag: '', rating: 4.7, colors: ['Indigo', 'Black'] },
  { id: 5, name: 'Ivory Evening Gown', cat: 'Women', price: 96000, old: 120000, img: img('photo-1496747611176-843222e1e57c'), tag: 'Limited', rating: 5.0, colors: ['Ivory', 'Blush'] },
  { id: 6, name: 'Street Runner Sneakers', cat: 'Shoes', price: 56700, old: 71000, img: img('photo-1549298916-b41d501d3772'), tag: 'Hot', rating: 4.9, colors: ['Red/White', 'All black'] },
  { id: 7, name: 'Structured Leather Tote', cat: 'Accessories', price: 73500, old: null, img: img('photo-1584917865442-de89df76afd3'), tag: 'New', rating: 4.8, colors: ['Tan', 'Black', 'Cream'] },
  { id: 8, name: 'Ankara Fusion Blazer', cat: 'Women', price: 52900, old: 68000, img: img('photo-1529139574466-a303027c1d8b'), tag: 'Lagos × Houston', rating: 4.9, colors: ['Sunset print', 'Ocean print'] },
  { id: 9, name: 'Classic Oxford Shirt', cat: 'Men', price: 26400, old: 33000, img: img('photo-1596755094514-f87e34085b2c'), tag: '', rating: 4.7, colors: ['White', 'Sky', 'Pink'] },
  { id: 10, name: 'Pleated Midi Skirt', cat: 'Women', price: 31700, old: null, img: img('photo-1487222477894-8943e31ef7b2'), tag: 'New', rating: 4.8, colors: ['Emerald', 'Black'] },
  { id: 11, name: 'Minimal Court Sneakers', cat: 'Shoes', price: 44900, old: 56000, img: img('photo-1608231387042-66d1773070a5'), tag: '', rating: 4.8, colors: ['White', 'Sand'] },
  { id: 12, name: 'Canvas Weekender Bag', cat: 'Accessories', price: 41200, old: 50000, img: img('photo-1553062407-98eeb64c6a62'), tag: 'Bestseller', rating: 4.9, colors: ['Brown', 'Olive'] },
]

const EXTRA = [
  { id: 13, name: 'Agbada Royal Set', cat: 'Men', price: 88000, old: 110000, img: img('photo-1507003211169-0a1dd7228f2d'), tag: 'Lagos × Houston', rating: 5.0, colors: ['Ivory', 'Navy', 'Wine'] },
  { id: 14, name: 'Ankara Wrap Dress', cat: 'Women', price: 42500, old: 55000, img: img('photo-1572804013309-59a88b7e92f1'), tag: 'Bestseller', rating: 4.9, colors: ['Sunset', 'Ocean'] },
  { id: 15, name: 'Houston Graphic Hoodie', cat: 'Men', price: 38900, old: null, img: img('photo-1556821840-3a63f95609a7'), tag: 'New', rating: 4.8, colors: ['Black', 'Cream'] },
  { id: 16, name: 'Satin Cami Top', cat: 'Women', price: 19800, old: 26000, img: img('photo-1509631179647-0177331693ae'), tag: '', rating: 4.7, colors: ['Champagne', 'Black'] },
  { id: 17, name: 'Leather Chelsea Boots', cat: 'Shoes', price: 72500, old: 90000, img: img('photo-1638247025967-b4e38f787b76'), tag: 'Hot', rating: 4.9, colors: ['Brown', 'Black'] },
  { id: 18, name: 'Stiletto Heels', cat: 'Shoes', price: 46800, old: null, img: img('photo-1543163521-1bf539c55dd2'), tag: 'New', rating: 4.8, colors: ['Nude', 'Red'] },
  { id: 19, name: 'Gold Hoop Earrings', cat: 'Accessories', price: 14500, old: 19000, img: img('photo-1617038220319-276d3cfab638'), tag: 'Bestseller', rating: 4.9, colors: ['Gold', 'Silver'] },
  { id: 20, name: 'Aviator Sunglasses', cat: 'Accessories', price: 22900, old: 30000, img: img('photo-1572635196237-14b3f281503f'), tag: '', rating: 4.8, colors: ['Black/Gold', 'Tortoise'] },
  { id: 21, name: 'Minimalist Watch 40mm', cat: 'Accessories', price: 68400, old: 85000, img: img('photo-1524805444758-089113d48a6d'), tag: 'Limited', rating: 5.0, colors: ['Silver', 'Gold'] },
  { id: 22, name: 'Cargo Utility Pants', cat: 'Men', price: 35600, old: null, img: img('photo-1517438476312-10d79c077509'), tag: 'New', rating: 4.7, colors: ['Olive', 'Black', 'Sand'] },
  { id: 23, name: 'Denim Mini Skirt', cat: 'Women', price: 24700, old: 32000, img: img('photo-1583496661160-fb5886a13d44'), tag: '', rating: 4.8, colors: ['Blue', 'Black'] },
  { id: 24, name: 'Polo Classic Fit', cat: 'Men', price: 21800, old: 28000, img: img('photo-1586363104862-3a5e2ab60d99'), tag: 'Bestseller', rating: 4.9, colors: ['White', 'Navy', 'Burgundy'] },
  { id: 25, name: 'Sequin Party Dress', cat: 'Women', price: 79200, old: 99000, img: img('photo-1566174053879-31528523f8ae'), tag: 'Hot', rating: 4.9, colors: ['Gold', 'Emerald'] },
  { id: 26, name: 'Running Flex Trainers', cat: 'Shoes', price: 51300, old: 64000, img: img('photo-1595950653106-6c9ebd614d3a'), tag: 'Bestseller', rating: 4.9, colors: ['White/Blue', 'Black'] },
  { id: 27, name: 'Leather Belt — Reversible', cat: 'Accessories', price: 16900, old: null, img: img('photo-1624222247344-550fb60583dc'), tag: '', rating: 4.7, colors: ['Black/Brown'] },
  { id: 28, name: 'Snapback Cap VT', cat: 'Accessories', price: 12800, old: 16500, img: img('photo-1588850561407-ed78c282e89b'), tag: 'New', rating: 4.8, colors: ['Black', 'Red', 'Cream'] },
  { id: 29, name: 'Tailored Wool Blazer', cat: 'Men', price: 81500, old: 102000, img: img('photo-1507679799987-c73779587ccf'), tag: 'Limited', rating: 5.0, colors: ['Charcoal', 'Navy'] },
  { id: 30, name: 'Floral Summer Dress', cat: 'Women', price: 36400, old: 47000, img: img('photo-1572804013309-59a88b7e92f1'), tag: '', rating: 4.8, colors: ['Floral pink', 'Floral blue'] },
  { id: 31, name: 'High-Top Canvas Sneakers', cat: 'Shoes', price: 32700, old: 41000, img: img('photo-1607522370275-f14206abe5d3'), tag: '', rating: 4.7, colors: ['White', 'Black'] },
  { id: 32, name: 'Crossbody Mini Bag', cat: 'Accessories', price: 38900, old: 48000, img: img('photo-1548036328-c9fa89d128fa'), tag: 'Bestseller', rating: 4.9, colors: ['Tan', 'Black', 'Red'] },
  { id: 33, name: 'Knit Sweater — Cream', cat: 'Women', price: 33900, old: null, img: img('photo-1576871337622-98d48d1cf531'), tag: 'New', rating: 4.8, colors: ['Cream', 'Cocoa'] },
  { id: 34, name: 'Linen Shorts Set', cat: 'Men', price: 29400, old: 38000, img: img('photo-1591195853828-11db59a44f6b'), tag: '', rating: 4.7, colors: ['Sand', 'Sage'] },
  { id: 35, name: 'Ballet Flats', cat: 'Shoes', price: 27600, old: 35000, img: img('photo-1525966222134-fcfa99b8ae77'), tag: 'New', rating: 4.8, colors: ['Blush', 'Black'] },
  { id: 36, name: 'Silk Scarf — Ankara Print', cat: 'Accessories', price: 15400, old: 20000, img: img('photo-1601924994987-69e26d50dc26'), tag: 'Lagos × Houston', rating: 4.9, colors: ['Sunset', 'Ocean'] },
]
SEED.push(...EXTRA)
SEED.forEach((p, i) => { p.stock = [3, 12, 5, 20, 2, 8, 15, 4][i % 8] })
export const REVIEW_POOL = [
  { name: 'Adaeze O.', city: 'Lagos', stars: 5, text: 'Quality pass my expectation. Delivery reach in 2 days, packaging clean.' },
  { name: 'Marcus T.', city: 'Houston', stars: 5, text: 'Ordered Tuesday, wore it Saturday. Fit is true to US sizing.' },
  { name: 'Fatima S.', city: 'Abuja', stars: 4, text: 'Beautiful piece, runs slightly small — size up if between sizes.' },
  { name: 'Jasmine R.', city: 'Atlanta', stars: 5, text: 'The Ankara detail gets compliments every single time.' },
  { name: 'Tunde B.', city: 'Lagos', stars: 5, text: 'Second order already. WhatsApp support replied in minutes.' },
  { name: 'Priya K.', city: 'New York', stars: 4, text: 'Fabric feels premium, colours exactly like the photos.' },
]
export const galleryFor = (p) => [p.img,
  img('photo-1445205170230-053b83016050'),
  img('photo-1441986300917-64674bd600d8'),
  img('photo-1567401893414-76b7b1e5a7a5')]

export const CATS = ['All', 'Women', 'Men', 'Shoes', 'Accessories']
export const SIZES = ['XS', 'S', 'M', 'L', 'XL']
export const USD_RATE = 1550
export const currency = () => { try { return localStorage.getItem('vt-currency') || 'NGN' } catch { return 'NGN' } }
export const naira = (n) => currency() === 'USD'
  ? '$' + Math.max(1, Math.round(n / USD_RATE)).toLocaleString('en-US')
  : '₦' + n.toLocaleString('en-NG')
export function CurrencyToggle() {
  const cur = currency()
  return (
    <button className="icon-btn" aria-label="Switch currency"
      onClick={() => { localStorage.setItem('vt-currency', cur === 'USD' ? 'NGN' : 'USD'); window.location.reload() }}>
      {cur === 'USD' ? '$ USD' : '₦ NGN'}
    </button>
  )
}
export const WA = '2348055246808'

export function StoreHome() {
  const [products, setProducts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('vt-products-v2')) || SEED } catch { return SEED }
  })
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('vt-cart')) || [] } catch { return [] } })
  const [wish, setWish] = useState([])
  const [quick, setQuick] = useState(null)
  const [size, setSize] = useState('M')
  const [color, setColor] = useState('')
  const [qty, setQty] = useState(1)
  const [drawer, setDrawer] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [order, setOrder] = useState(null)
  const [admin, setAdmin] = useState(false)
  const [orders, setOrders] = useState(() => { try { return JSON.parse(localStorage.getItem('vt-orders')) || [] } catch { return [] } })
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: 'Lagos, Nigeria' })
  const [newProduct, setNewProduct] = useState({ name: '', price: '', cat: 'Women' })
  const [tab, setTab] = useState('all')
  const [maxPrice, setMaxPrice] = useState(100000)
  const [saleOnly, setSaleOnly] = useState(false)
  const [freeShip, setFreeShip] = useState(false)
  const [fit, setFit] = useState('Regular')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])

  useEffect(() => { localStorage.setItem('vt-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('vt-products-v2', JSON.stringify(products)) }, [products])
  useEffect(() => { localStorage.setItem('vt-orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) }, [toast])

  const visible = useMemo(() => {
    let list = products.filter(p =>
      (cat === 'All' || p.cat === cat) &&
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      p.price <= maxPrice &&
      (!saleOnly || p.old) &&
      (!freeShip || p.price >= 75000) &&
      (tab === 'all' || (tab === 'new' && p.tag === 'New') || (tab === 'best' && p.rating >= 4.9) || (tab === 'sale' && p.old)),
    )
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [products, cat, query, sort, maxPrice, saleOnly, freeShip, tab])

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const delivery = subtotal === 0 || subtotal - discount >= 75000 ? 0 : 3500
  const total = subtotal - discount + delivery
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  const addToCart = (p, sz = 'M', col = p.colors?.[0] || 'Standard', q = 1) => {
    const key = `${p.id}-${sz}-${col}`
    setCart(prev => {
      const found = prev.find(i => i.key === key)
      if (found) return prev.map(i => i.key === key ? { ...i, qty: i.qty + q } : i)
      return [...prev, { key, id: p.id, name: p.name, price: p.price, img: p.img, size: sz, color: col, qty: q }]
    })
    setToast(`Added ${p.name} (${sz}) to bag`)
    setDrawer(true)
  }

  const placeOrder = (method) => {
    const ref = 'VT-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    const newOrder = { ref, items: cart, total, method, customer: form, status: 'Confirmed', date: new Date().toLocaleString() }
    setOrders(prev => [newOrder, ...prev])
    setOrder(newOrder)
    setCart([]); setCheckout(false); setDrawer(false)
  }

  const waOrder = () => {
    const lines = cart.map(i => `• ${i.name} (${i.size}, ${i.color}) x${i.qty} — ${naira(i.price * i.qty)}`).join('\n')
    const text = encodeURIComponent(`Hello VELVET THREAD, I want to order:\n${lines}\nTotal: ${naira(total)}`)
    window.open(`https://wa.me/${WA}?text=${text}`, '_blank')
  }

  return (
    <div className="app">
      <SaleCountdown />
      <div className="topbar">Free delivery: Lagos over ₦75,000 · US over $75 · Use code <b>STACK10</b> for 10% off</div>
      <header className="nav">
        <a className="logo" href="/">VELVET<span>THREAD</span></a>
        <nav className="links">
          {CATS.slice(1).map(c => <a key={c} href={`/shop?cat=${c}`}>{c}</a>)}
          <a href="/lookbook">Lookbook</a>
          <a href="/about">About</a>
          <a href="/track">Track order</a>
          <a href="/admin">Admin</a>
        </nav>
        <div className="nav-actions">
          <input placeholder="Search styles…" value={query} onChange={e => setQuery(e.target.value)} />
          <DarkToggle />
          <CurrencyToggle />
          <a className="icon-btn" href="/wishlist" aria-label="Wishlist">♡ {wish.length || ''}</a>
          <a className="bag-btn" href="/cart">Bag ({cartCount})</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-carousel">
          <Carousel autoPlay={6000}>
            {[
              ['photo-1490481651871-ab68de25d43d', 'New season editorial'],
              ['photo-1483985988355-763728e1935b', 'Weekend edit'],
              ['photo-1445205170230-053b83016050', 'The collection rail'],
              ['photo-1515886657613-9f3515b0c78f', 'City muse'],
            ].map(([id, alt]) => (
              <img key={id} src={img(id)} alt={alt} className="hero-slide" />
            ))}
          </Carousel>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">New season · Houston ↔ Lagos → Worldwide</p>
          <h1>Wear the<br /><em>moment.</em></h1>
          <p>Statement pieces, honest prices, delivered fast. Pay with card, Paystack, transfer, or order on WhatsApp.</p>
          <div className="hero-ctas">
            <a href="#shop" className="btn primary">Shop the drop</a>
            <button className="btn ghost" onClick={() => { setCat('Women'); document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }) }}>Women's edit</button>
          </div>
          <div className="hero-stats"><span><b>4.9★</b> rated</span><span><b>24–48h</b> US & Lagos delivery</span><span><b>7-day</b> easy returns</span></div>
        </div>
      </section>

      <div className="marquee"><div>{Array(2).fill('NEW DROP ✦ ANKARA FUSION ✦ FREE DELIVERY OVER ₦75K ✦ PAYSTACK SECURE ✦ ').join('')}</div></div>

      <section className="shop" style={{ paddingBottom: 0 }}>
        <div className="shop-head"><h2>Bestsellers</h2><a className="btn ghost-dark" href="/shop">Shop all 36 styles →</a></div>
        <Carousel className="mt-6" autoPlay={6500}>
          {products.filter(p => p.rating >= 4.9).slice(0, 6).map(p => (
            <a key={p.id} href={`/product/${p.id}`} className="best-slide">
              <img src={p.img} alt={p.name} loading="lazy" />
              <span className="best-copy"><b>{p.name}</b><small>{p.cat} · ★ {p.rating} · {naira(p.price)}</small></span>
            </a>
          ))}
        </Carousel>
      </section>

      <main id="shop" className="shop">
        <Breadcrumb items={['Home', 'Shop', cat]} />
        <div className="shop-head" style={{ marginTop: 14 }}>
          <h2>{cat === 'All' ? 'The Collection' : cat}</h2>
          <Tabs
            value={tab}
            onChange={(v) => { setTab(v); setPage(1) }}
            tabs={[
              { value: 'all', label: 'All styles' },
              { value: 'new', label: 'New in' },
              { value: 'best', label: 'Bestsellers' },
              { value: 'sale', label: 'Sale' },
            ]}
          />
          <div className="filters">
            {CATS.map(c => <button key={c} className={cat === c ? 'chip active' : 'chip'} onClick={() => setCat(c)}>{c}</button>)}
            <DropdownMenu
              label={`Sort: ${{ featured: 'Featured', low: 'Price ↑', high: 'Price ↓', rating: 'Top rated' }[sort]}`}
              onSelect={setSort}
              items={[
                { value: 'featured', label: 'Featured' },
                { value: 'low', label: 'Price: low → high' },
                { value: 'high', label: 'Price: high → low' },
                { value: 'rating', label: 'Top rated' },
              ]}
            />
          </div>
        </div>

        <Card className="mt-6">
          <CardContent className="grid gap-6 pt-6 md:grid-cols-4">
            <div>
              <Label>Max price</Label>
              <div className="mt-3"><Slider value={maxPrice} min={15000} max={100000} onChange={setMaxPrice} format={naira} /></div>
            </div>
            <div className="flex flex-col gap-3">
              <Checkbox id="sale-only" checked={saleOnly} onChange={setSaleOnly} label="On sale only" />
              <Switch checked={freeShip} onChange={setFreeShip} label="Free-delivery styles" />
            </div>
            <div>
              <Label>Preferred fit</Label>
              <div className="mt-3"><RadioGroup name="fit" options={['Slim', 'Regular', 'Oversized']} value={fit} onChange={setFit} /></div>
            </div>
            <Alert title="STACK10 is live">
              10% off your first order, plus free US & Lagos delivery over ₦75,000.
            </Alert>
          </CardContent>
        </Card>

        {loading ? (
          <div className="grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}><Skeleton className="aspect-[4/5] w-full" /><Skeleton className="mt-3 h-5 w-2/3" /><Skeleton className="mt-2 h-4 w-1/3" /></div>
            ))}
          </div>
        ) : (
        <div className="grid">
          {visible.slice((page - 1) * 8, page * 8).map(p => (
            <article key={p.id} className="card">
              <div className="card-img" onClick={() => { setQuick(p); setSize('M'); setColor(p.colors?.[0] || ''); setQty(1) }}>
                <img src={p.img} alt={p.name} loading="lazy" />
                {p.tag && <Badge className="tag">{p.tag}</Badge>}
                {p.old && <span className="sale">-{Math.round((1 - p.price / p.old) * 100)}%</span>}
                <Tooltip label="Save to wishlist"><button className="heart" aria-label="Add to wishlist" onClick={e => { e.stopPropagation(); setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id]) }}>
                  {wish.includes(p.id) ? '♥' : '♡'}
                </button></Tooltip>
                <span className="quick-label">Quick view</span>
              </div>
              <div className="card-body">
                <div><h3>{p.name}</h3><p className="meta">{p.cat} · ★ {p.rating}</p></div>
                <p className="price">{naira(p.price)} {p.old && <s>{naira(p.old)}</s>}</p>
              </div>
              <button className="btn dark full" onClick={() => addToCart(p)}>Add to bag</button>
            </article>
          ))}
          {visible.length === 0 && <p className="empty">No styles match those filters yet.</p>}
        </div>
        )}
        <div className="mt-10">
          <Pagination page={page} pages={Math.ceil(visible.length / 8)} onChange={setPage} />
        </div>
      </main>

      <section className="perks">
        <div><b>🚚 Fast delivery</b><p>Lagos 24–48h · US 3–5 business days · Nigeria nationwide 2–4 days, tracked by SMS/WhatsApp.</p></div>
        <div><b>🔒 Secure payment</b><p>Paystack card & transfer, or pay on delivery in Lagos (US: card checkout).</p></div>
        <div><b>↩️ Easy returns</b><p>7-day size exchange, no questions, pickup arranged for you.</p></div>
        <div><b>💬 WhatsApp support</b><p>Real human styling help, 8am–10pm daily.</p></div>
      </section>

      <section className="shop" style={{ paddingTop: 10 }}>
        <h2>Loved in Houston & Lagos</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
          {[
            ['Adaeze O.', 'AO', 'The Ankara blazer sold out my pop-up. Quality is serious, delivery was next day.'],
            ['Tunde B.', 'TB', 'Ordered sneakers Monday morning, wearing them Wednesday. Checkout took one minute.'],
            ['Fatima S.', 'FS', 'Size exchange was painless on WhatsApp. This is how every store should feel.'],
          ].map(([name, initials, quote]) => (
            <Card key={name}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar fallback={initials} />
                  <div><CardTitle>{name}</CardTitle><CardDescription>★★★★★ Verified buyer</CardDescription></div>
                </div>
              </CardHeader>
              <CardContent><p className="text-sm leading-relaxed text-muted-foreground">“{quote}”</p></CardContent>
              <CardFooter><Badge variant="secondary">Velvet Thread customer</Badge></CardFooter>
            </Card>
          ))}
        </div>
        <Separator className="my-10" />
        <h2>Questions</h2>
        <Accordion items={[
          { title: 'How fast is delivery?', body: 'Lagos 24–48 hours · US 3–5 business days · Nigeria nationwide 2–4 days. Every order gets WhatsApp tracking updates.' },
          { title: 'Can I pay on delivery?', body: 'Yes, in Lagos (US: card checkout). Elsewhere, pay securely with Paystack card or transfer at checkout.' },
          { title: 'What if my size is wrong?', body: 'Free size exchange within 7 days — message us on WhatsApp and we arrange pickup.' },
          { title: 'Do you sell wholesale?', body: 'Yes. Boutiques get tiered pricing from 20 pieces. Chat with us for the wholesale list.' },
        ]} />
        <Card className="mt-10">
          <CardHeader>
            <CardTitle>Join the drop list</CardTitle>
            <CardDescription>First access to new pieces and members-only prices.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-wrap gap-3" onSubmit={e => { e.preventDefault(); setToast('Welcome to the drop list 🎉'); e.target.reset() }}>
              <Input required type="email" placeholder="you@email.com" className="max-w-xs" />
              <Textarea placeholder="What styles do you want more of? (optional)" className="max-w-sm" />
              <Button type="submit" size="lg">Join</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {admin && (
        <section className="admin">
          <h2>Store admin <span>(demo — data saves in your browser)</span></h2>
          <div className="admin-grid">
            <form onSubmit={e => {
              e.preventDefault()
              if (!newProduct.name || !newProduct.price) return
              setProducts(prev => [{ id: Date.now(), name: newProduct.name, cat: newProduct.cat, price: Number(newProduct.price), old: null, img: img('photo-1445205170230-053b83016050'), tag: 'New', rating: 5.0, colors: ['Standard'] }, ...prev])
              setNewProduct({ name: '', price: '', cat: 'Women' }); setToast('Product added to store')
            }}>
              <h3>Add product</h3>
              <input placeholder="Product name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
              <input placeholder="Price (₦)" type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
              <select value={newProduct.cat} onChange={e => setNewProduct({ ...newProduct, cat: e.target.value })}>
                {CATS.slice(1).map(c => <option key={c}>{c}</option>)}
              </select>
              <button className="btn primary">Add to store</button>
            </form>
            <div>
              <h3>Orders ({orders.length}) · Revenue {naira(orders.reduce((s, o) => s + o.total, 0))}</h3>
              {orders.length === 0 && <p className="meta">No orders yet — place a test order and it appears here.</p>}
              {orders.length > 0 && (
                <Table
                  columns={['Reference', 'Customer', 'Items', 'Total', 'Method', 'Status']}
                  rows={orders.map(o => [o.ref, o.customer.name || 'Guest', o.items.length, naira(o.total), o.method, o.status])}
                />
              )}
              {orders.map(o => (
                <div key={o.ref} className="order-row">
                  <span><b>{o.ref}</b> · {o.customer.name || 'Guest'} · {o.items.length} item(s)</span>
                  <span>{naira(o.total)} · {o.method}</span>
                  <select value={o.status} onChange={e => setOrders(prev => prev.map(x => x.ref === o.ref ? { ...x, status: e.target.value } : x))}>
                    {['Confirmed', 'Packed', 'Shipped', 'Delivered'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer>
        <div><b>VELVET THREAD</b><p>American–Nigerian fashion, delivered worldwide.</p></div>
        <p className="concept">Concept store built by <a href="https://ifeoluwaportfolio-ten.vercel.app/" target="_blank" rel="noreferrer">IFE STACK</a> — want one for your brand? <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
      </footer>

      {quick && (
        <div className="overlay" onClick={() => setQuick(null)}>
          <div className="modal quick-modal" onClick={e => e.stopPropagation()}>
            <button className="x" onClick={() => setQuick(null)}>×</button>
            <img src={quick.img} alt={quick.name} />
            <div className="quick-body">
              <p className="meta">{quick.cat} · ★ {quick.rating} · In stock</p>
              <h3>{quick.name}</h3>
              <p className="price big">{naira(quick.price)} {quick.old && <s>{naira(quick.old)}</s>}</p>
              <p className="desc">Premium fabric, tailored fit, made to be noticed. Free size exchange within 7 days.</p>
              <label>Size</label>
              <div className="row">{SIZES.map(s => <button key={s} className={size === s ? 'chip active' : 'chip'} onClick={() => setSize(s)}>{s}</button>)}</div>
              <label>Colour</label>
              <div className="row">{(quick.colors || []).map(c => <button key={c} className={color === c ? 'chip active' : 'chip'} onClick={() => setColor(c)}>{c}</button>)}</div>
              <label>Quantity</label>
              <div className="row qty"><button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b><button onClick={() => setQty(qty + 1)}>+</button></div>
              <button className="btn primary full" onClick={() => { addToCart(quick, size, color, qty); setQuick(null) }}>Add to bag — {naira(quick.price * qty)}</button>
            </div>
          </div>
        </div>
      )}

      {drawer && (
        <div className="overlay" onClick={() => setDrawer(false)}>
          <aside className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-head"><h3>Your bag ({cartCount})</h3><button className="x" onClick={() => setDrawer(false)}>×</button></div>
            {cart.length === 0 && <p className="empty">Your bag is empty. The drop is waiting 👀</p>}
            {cart.map(i => (
              <div key={i.key} className="cart-row">
                <img src={i.img} alt={i.name} />
                <div><b>{i.name}</b><p className="meta">{i.size} · {i.color}</p>
                  <div className="row qty small">
                    <button onClick={() => setCart(c => c.map(x => x.key === i.key ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}>−</button>
                    <b>{i.qty}</b>
                    <button onClick={() => setCart(c => c.map(x => x.key === i.key ? { ...x, qty: x.qty + 1 } : x))}>+</button>
                    <button className="remove" onClick={() => setCart(c => c.filter(x => x.key !== i.key))}>Remove</button>
                  </div>
                </div>
                <b>{naira(i.price * i.qty)}</b>
              </div>
            ))}
            {cart.length > 0 && (
              <>
                <div style={{ marginTop: 18 }}>
                  <p className="meta">{subtotal - discount >= 75000 ? '🎉 Free delivery unlocked' : `Add ${naira(75000 - (subtotal - discount))} more for free delivery`}</p>
                  <Progress value={((subtotal - discount) / 75000) * 100} />
                </div>
                <div className="promo">
                  <input placeholder="Promo code (try STACK10)" value={promo} onChange={e => setPromo(e.target.value)} />
                  <button className="btn dark" onClick={() => { setPromoApplied(promo.trim().toUpperCase() === 'STACK10'); setToast(promo.trim().toUpperCase() === 'STACK10' ? '10% off applied 🎉' : 'Code not recognised') }}>Apply</button>
                </div>
                <div className="totals">
                  <p><span>Subtotal</span><b>{naira(subtotal)}</b></p>
                  {discount > 0 && <p><span>STACK10 discount</span><b>-{naira(discount)}</b></p>}
                  <p><span>Delivery</span><b>{delivery === 0 ? 'FREE' : naira(delivery)}</b></p>
                  <p className="grand"><span>Total</span><b>{naira(total)}</b></p>
                </div>
                <button className="btn primary full" onClick={() => setCheckout(true)}>Checkout securely</button>
                <button className="btn wa full" onClick={waOrder}>Order on WhatsApp instead</button>
              </>
            )}
          </aside>
        </div>
      )}

      {checkout && (
        <div className="overlay" onClick={() => setCheckout(false)}>
          <form className="modal checkout" onClick={e => e.stopPropagation()} onSubmit={e => { e.preventDefault(); placeOrder('Paystack (demo)') }}>
            <button type="button" className="x" onClick={() => setCheckout(false)}>×</button>
            <h3>Checkout</h3>
            <p className="meta">Demo checkout — in production this opens Paystack for card/transfer payment.</p>
            <input required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input required placeholder="Phone / WhatsApp" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <input required placeholder="Delivery address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}>
              {['Lagos, Nigeria', 'Abuja, Nigeria', 'Houston, USA', 'New York, USA', 'Atlanta, USA', 'Los Angeles, USA', 'Port Harcourt, Nigeria', 'Other'].map(c => <option key={c}>{c}</option>)}
            </select>
            <button className="btn primary full">Pay {naira(total)} with Paystack</button>
            <button type="button" className="btn ghost-dark full" onClick={() => placeOrder('Pay on delivery')}>Pay on delivery (Lagos) / COD where available</button>
          </form>
        </div>
      )}

      {order && (
        <div className="overlay" onClick={() => setOrder(null)}>
          <div className="modal success" onClick={e => e.stopPropagation()}>
            <div className="check">✓</div>
            <h3>Order confirmed, {order.customer.name?.split(' ')[0] || 'friend'}!</h3>
            <p>Reference <b>{order.ref}</b> · {naira(order.total)} · {order.method}</p>
            <div className="track">
              {['Confirmed', 'Packed', 'Shipped', 'Delivered'].map((s, i) => (
                <div key={s} className={i === 0 ? 'step done' : 'step'}><span>{i === 0 ? '✓' : i + 1}</span>{s}</div>
              ))}
            </div>
            <p className="meta">Tracking updates would arrive by WhatsApp/SMS. Check Admin to manage this order.</p>
            <button className="btn primary full" onClick={() => setOrder(null)}>Keep shopping</button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
      <FirstOrderPopup />
      <button className="sticky-bag" onClick={() => setDrawer(true)}>🛍 Bag ({cartCount}){subtotal > 0 ? ` · ${naira(subtotal)}` : ''}</button>
    </div>
  )
}


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ShopPage, ProductPage, CartPage, CheckoutPage, AdminPage, AboutPage, LookbookPage, WishlistPage, TrackPage, NotFoundPage } from './pages.jsx'

export function SaleCountdown() {
  const [left, setLeft] = useState('')
  useEffect(() => {
    const tick = () => {
      const end = new Date(); end.setHours(23, 59, 59, 999)
      let d = Math.max(0, end - Date.now())
      const h = String(Math.floor(d / 3.6e6)).padStart(2, '0')
      const m = String(Math.floor(d % 3.6e6 / 6e4)).padStart(2, '0')
      const sec = String(Math.floor(d % 6e4 / 1e3)).padStart(2, '0')
      setLeft(`${h}:${m}:${sec}`)
    }
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t)
  }, [])
  return <div className="sale-bar">⚡ Flash sale ends tonight — <b>{left}</b> left · Extra 10% with <b>STACK10</b></div>
}
export function DarkToggle() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('vt-theme') === 'dark' } catch { return false } })
  useEffect(() => {
    document.documentElement.classList.toggle('vt-dark', dark)
    try { localStorage.setItem('vt-theme', dark ? 'dark' : 'light') } catch {}
  }, [dark])
  return <button className="icon-btn" aria-label="Toggle dark mode" onClick={() => setDark(!dark)}>{dark ? '☀️' : '🌙'}</button>
}
export function FirstOrderPopup() {
  const [show, setShow] = useState(false)
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  useEffect(() => {
    try { if (localStorage.getItem('vt-popup')) return } catch {}
    const t = setTimeout(() => setShow(true), 6000)
    return () => clearTimeout(t)
  }, [])
  if (!show) return null
  const close = () => { setShow(false); try { localStorage.setItem('vt-popup', '1') } catch {} }
  return (
    <div className="overlay" onClick={close}>
      <div className="modal popup" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={close}>✕</button>
        {done ? <>
          <h3>You're in 🎉</h3><p>Use <b>STACK10</b> for 10% off your first order.</p>
          <button className="btn primary" onClick={close}>Start shopping</button>
        </> : <>
          <p className="eyebrow dark">First order treat</p>
          <h3>10% off, on us</h3>
          <p>Join the drop list for early access to Houston × Lagos releases.</p>
          <input placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          <button className="btn primary" disabled={!email.includes('@')} onClick={() => { setDone(true); try { localStorage.setItem('vt-popup', '1') } catch {} }}>Claim 10% off</button>
        </>}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StoreHome />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/lookbook" element={<LookbookPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/track" element={<TrackPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
