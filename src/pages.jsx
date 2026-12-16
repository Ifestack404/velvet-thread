import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { CATS, CurrencyToggle, DarkToggle, FirstOrderPopup, REVIEW_POOL, SEED, SIZES, SaleCountdown, WA, galleryFor, img, naira } from './App.jsx'
import {
  Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Card, CardContent,
  CardDescription, CardHeader, CardTitle, Checkbox, Input, Label, Pagination,
  Progress, Select, Separator, Slider, Switch, Table, Tabs, Textarea,
} from './components/ui/index.jsx'

function useStored(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue]
}
export const useProducts = () => useStored('vt-products-v2', SEED)
export const useCart = () => useStored('vt-cart', [])
export const useOrders = () => useStored('vt-orders', [])
export const useWish = () => useStored('vt-wish', [])

export function Layout({ children }) {
  const [cart] = useCart()
  const count = cart.reduce((s, i) => s + i.qty, 0)
  return (
    <div className="app">
      <SaleCountdown />
      <div className="topbar">Free delivery: Lagos over ₦75,000 · US over $75 · Use code <b>STACK10</b> for 10% off</div>
      <header className="nav">
        <Link className="logo" to="/">VELVET<span>THREAD</span></Link>
        <nav className="links">
          <Link to="/shop">Shop</Link>
          {CATS.slice(1).map(c => <Link key={c} to={`/shop?cat=${c}`}>{c}</Link>)}
          <Link to="/lookbook">Lookbook</Link>
          <Link to="/about">About</Link>
          <Link to="/track">Track order</Link>
          <Link to="/admin">Admin</Link>
        </nav>
        <div className="nav-actions">
          <DarkToggle />
          <CurrencyToggle />
          <Link className="icon-btn" to="/account">Account</Link>
          <Link className="icon-btn" to="/wishlist" aria-label="Wishlist">♡</Link>
          <Link className="bag-btn" to="/cart">Bag ({count})</Link>
        </div>
      </header>
      {children}
      <footer>
        <div><b>VELVET THREAD</b><p>American–Nigerian fashion, delivered worldwide.</p></div>
        <nav className="flex flex-wrap gap-4">
          <Link to="/shop">Shop</Link><Link to="/lookbook">Lookbook</Link>
          <Link to="/about">About</Link><Link to="/track">Track order</Link>
          <Link to="/wishlist">Wishlist</Link><Link to="/admin">Admin</Link>
        </nav>
        <p className="concept">Concept store built by <a href="https://ifeoluwaportfolio-ten.vercel.app/" target="_blank" rel="noreferrer">IFE STACK</a> — want one for your brand? <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
      </footer>
    </div>
  )
}

function ProductCard({ p }) {
  const [cart, setCart] = useCart()
  const [wish, setWish] = useWish()
  const add = () => {
    const key = `${p.id}-M-${p.colors?.[0] || 'Standard'}`
    setCart(prev => {
      const f = prev.find(i => i.key === key)
      return f ? prev.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { key, id: p.id, name: p.name, price: p.price, img: p.img, size: 'M', color: p.colors?.[0] || 'Standard', qty: 1 }]
    })
  }
  return (
    <article className="card">
      <Link to={`/product/${p.id}`} className="card-img block">
        <img src={p.img} alt={p.name} loading="lazy" />
        {p.tag && <Badge className="tag">{p.tag}</Badge>}
        {p.old && <span className="sale">-{Math.round((1 - p.price / p.old) * 100)}%</span>}
        <span className="quick-label">View product</span>
      </Link>
      <button className="heart" style={{ position: 'relative', float: 'right', margin: '-52px 12px 0 0', zIndex: 2 }} aria-label="Wishlist"
        onClick={() => setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id])}>
        {wish.includes(p.id) ? '♥' : '♡'}
      </button>
      <div className="card-body">
        <div><h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3><p className="meta">{p.cat} · ★ {p.rating}</p></div>
        <p className="price">{naira(p.price)} {p.old && <s>{naira(p.old)}</s>}</p>
      </div>
      <button className="btn dark full" onClick={add}>Add to bag</button>
    </article>
  )
}

export function RecentlyViewed({ products }) {
  let ids = []
  try { ids = JSON.parse(localStorage.getItem('vt-recent') || '[]') } catch {}
  const items = ids.map(id => products.find(p => p.id === id)).filter(Boolean)
  if (!items.length) return null
  return (
    <section className="recent"><h3>Recently viewed</h3>
      <div className="recent-rail">{items.map(p => (
        <Link key={p.id} to={`/product/${p.id}`} className="recent-card">
          <img src={p.img} alt={p.name} loading="lazy" /><b>{p.name}</b><small>{naira(p.price)}</small>
        </Link>))}</div>
    </section>
  )
}

export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const [products] = useProducts()
  const cat = params.get('cat') || 'All'
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('all')
  const [maxPrice, setMaxPrice] = useState(100000)
  const [saleOnly, setSaleOnly] = useState(false)
  const [page, setPage] = useState(1)
  const visible = useMemo(() => products.filter(p =>
    (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(query.toLowerCase()) &&
    p.price <= maxPrice && (!saleOnly || p.old) &&
    (tab === 'all' || (tab === 'new' && p.tag === 'New') || (tab === 'best' && p.rating >= 4.9) || (tab === 'sale' && p.old)),
  ), [products, cat, query, maxPrice, saleOnly, tab])
  return (
    <Layout>
      <main className="shop">
        <Breadcrumb items={['Home', 'Shop', cat]} />
        <div className="shop-head" style={{ marginTop: 14 }}>
          <h2>{cat === 'All' ? 'Shop all' : cat}</h2>
          <Tabs value={tab} onChange={v => { setTab(v); setPage(1) }} tabs={[
            { value: 'all', label: 'All' }, { value: 'new', label: 'New in' },
            { value: 'best', label: 'Bestsellers' }, { value: 'sale', label: 'Sale' },
          ]} />
        </div>
        <div className="filters" style={{ marginTop: 18 }}>
          {CATS.map(c => (
            <button key={c} className={cat === c ? 'chip active' : 'chip'}
              onClick={() => { setParams(c === 'All' ? {} : { cat: c }); setPage(1) }}>{c}</button>
          ))}
          <Input placeholder="Search styles…" value={query} onChange={e => setQuery(e.target.value)} className="max-w-[220px]" />
        </div>
        <Card className="mt-6"><CardContent className="grid gap-6 pt-6 md:grid-cols-3">
          <div><Label>Max price</Label><div className="mt-3"><Slider value={maxPrice} min={15000} max={100000} onChange={setMaxPrice} format={naira} /></div></div>
          <Checkbox id="shop-sale" checked={saleOnly} onChange={setSaleOnly} label="On sale only" />
          <Alert title={`${visible.length} styles`}>Free delivery: Lagos over ₦75,000 · US over $75 · STACK10 = 10% off.</Alert>
        </CardContent></Card>
        <RecentlyViewed products={products} />
      <div className="grid">
          {visible.slice((page - 1) * 8, page * 8).map(p => <ProductCard key={p.id} p={p} />)}
          {visible.length === 0 && <p className="empty">No styles match those filters.</p>}
        </div>
        <div className="mt-10"><Pagination page={page} pages={Math.ceil(visible.length / 8)} onChange={setPage} /></div>
      </main>
    </Layout>
  )
}

export function SizeGuideModal({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose}>✕</button>
        <h3>Size guide — US / UK / EU</h3>
        <table className="size-table"><thead><tr><th>Size</th><th>US</th><th>UK</th><th>EU</th><th>Chest (in)</th></tr></thead>
        <tbody>{[['XS','0–2','4–6','32–34','32–34'],['S','4–6','8–10','36–38','34–36'],['M','8–10','12–14','40–42','36–38'],['L','12–14','16–18','44–46','38–41'],['XL','16–18','20–22','48–50','41–44']].map(r =>
          <tr key={r[0]}>{r.map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody></table>
        <p>Between sizes? Size up for Ankara and tailored pieces.</p>
      </div>
    </div>
  )
}

export function ProductPage() {
  const { id } = useParams()
  const [products] = useProducts()
  const [cart, setCart] = useCart()
  const [wish, setWish] = useWish()
  const navigate = useNavigate()
  const p = products.find(x => String(x.id) === id)
  const [size, setSize] = useState('M')
  const [color, setColor] = useState('')
  const [qty, setQty] = useState(1)
  const [shot, setShot] = useState(0)
  const [sizeGuide, setSizeGuide] = useState(false)
  useEffect(() => {
    try {
      const prev = JSON.parse(localStorage.getItem('vt-recent') || '[]').filter(id => id !== p.id)
      localStorage.setItem('vt-recent', JSON.stringify([p.id, ...prev].slice(0, 6)))
    } catch {}
  }, [p.id])
  if (!p) return <Layout><main className="shop"><h2>Product not found</h2><Link className="btn primary" to="/shop">Back to shop</Link></main></Layout>
  const chosenColor = color || p.colors?.[0] || 'Standard'
  const related = products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4)
  const add = (goCart) => {
    const key = `${p.id}-${size}-${chosenColor}`
    setCart(prev => {
      const f = prev.find(i => i.key === key)
      return f ? prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i)
        : [...prev, { key, id: p.id, name: p.name, price: p.price, img: p.img, size, color: chosenColor, qty }]
    })
    if (goCart) navigate('/cart')
  }
  return (
    <Layout>
      <main className="shop">
        <Breadcrumb items={['Home', 'Shop', p.cat, p.name]} />
        <div className="grid gap-10 md:grid-cols-2" style={{ marginTop: 24 }}>
          <div className="card-img" style={{ borderRadius: 26 }}><img src={p.img} alt={p.name} />{p.tag && <Badge className="tag">{p.tag}</Badge>}</div>
          <div>
            <p className="meta">{p.cat} · ★ {p.rating} · In stock · Ships in 24h</p>
            <h2 style={{ fontSize: 42 }}>{p.name}</h2>
            <p className="price big">{naira(p.price)} {p.old && <s>{naira(p.old)}</s>}</p>
            <p className="desc">Premium fabric, tailored fit, made to be noticed. Free size exchange within 7 days, tracked delivery nationwide.</p>
            <Label>Size</Label>
            <div className="row" style={{ margin: '10px 0 18px' }}>{SIZES.map(s => <button key={s} className={size === s ? 'chip active' : 'chip'} onClick={() => setSize(s)}>{s}</button>)}</div>
            <Label>Colour</Label>
            <div className="row" style={{ margin: '10px 0 18px' }}>{(p.colors || []).map(c => <button key={c} className={chosenColor === c ? 'chip active' : 'chip'} onClick={() => setColor(c)}>{c}</button>)}</div>
            <Label>Quantity</Label>
            <div className="row qty" style={{ margin: '10px 0 22px' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b><button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <Button size="lg" className="w-full" onClick={() => add(true)}>Add to bag — {naira(p.price * qty)}</Button>
            <Button variant="outline" size="lg" className="mt-3 w-full"
              onClick={() => setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id])}>
              {wish.includes(p.id) ? '♥ Saved to wishlist' : '♡ Save to wishlist'}
            </Button>
            <Separator className="my-8" />
            <Accordion items={[
              { title: 'Delivery & returns', body: 'Lagos 24–48h · US 3–5 business days · Nigeria nationwide 2–4 days. Free 7-day size exchange with pickup.' },
              { title: 'Fabric & care', body: 'Premium breathable fabric. Cold wash, hang dry, cool iron.' },
              { title: 'Size guide', body: 'True to size. Between sizes? Size up for a relaxed fit.' },
            ]} />
          </div>
        </div>
        {related.length > 0 && (<><h2 style={{ marginTop: 56 }}>Complete the look</h2>
          <div className="grid">{related.map(r => <ProductCard key={r.id} p={r} />)}</div></>)}
      </main>
    </Layout>
  )
}

function totals(cart, promoApplied) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const delivery = subtotal === 0 || subtotal - discount >= 75000 ? 0 : 3500
  return { subtotal, discount, delivery, total: subtotal - discount + delivery }
}

export function CartPage() {
  const [cart, setCart] = useCart()
  const [promo, setPromo] = useState('')
  const [applied, setApplied] = useState(() => { try { return localStorage.getItem('vt-promo') === 'STACK10' } catch { return false } })
  const t = totals(cart, applied)
  return (
    <Layout><main className="shop">
      <Breadcrumb items={['Home', 'Bag']} />
      <h2 style={{ marginTop: 14 }}>Your bag</h2>
      {cart.length === 0 ? (
        <Card className="mt-6"><CardContent className="pt-6">
          <p>Your bag is empty.</p><Link className="btn primary" to="/shop" style={{ marginTop: 14 }}>Shop the drop</Link>
        </CardContent></Card>
      ) : (
        <div className="grid gap-8 md:grid-cols-[1fr_380px]" style={{ marginTop: 24 }}>
          <div>
            {cart.map(i => (
              <div key={i.key} className="cart-row">
                <img src={i.img} alt={i.name} />
                <div><b><Link to={`/product/${i.id}`}>{i.name}</Link></b><p className="meta">{i.size} · {i.color}</p>
                  <div className="row qty small">
                    <button onClick={() => setCart(c => c.map(x => x.key === i.key ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}>−</button>
                    <b>{i.qty}</b>
                    <button onClick={() => setCart(c => c.map(x => x.key === i.key ? { ...x, qty: x.qty + 1 } : x))}>+</button>
                    <button className="remove" onClick={() => setCart(c => c.filter(x => x.key !== i.key))}>Remove</button>
                  </div>
                </div><b>{naira(i.price * i.qty)}</b>
              </div>
            ))}
          </div>
          <Card><CardHeader><CardTitle>Order summary</CardTitle></CardHeader><CardContent>
            <p className="meta">{t.subtotal - t.discount >= 75000 ? '🎉 Free delivery unlocked' : `Add ${naira(75000 - (t.subtotal - t.discount))} more for free delivery`}</p>
            <Progress value={((t.subtotal - t.discount) / 75000) * 100} />
            <div className="promo">
              <Input placeholder="Promo code (STACK10)" value={promo} onChange={e => setPromo(e.target.value)} />
              <Button variant="secondary" onClick={() => { const ok = promo.trim().toUpperCase() === 'STACK10'; setApplied(ok); try { ok ? localStorage.setItem('vt-promo', 'STACK10') : localStorage.removeItem('vt-promo') } catch {} }}>Apply</Button>
            </div>
            <div className="totals">
              <p><span>Subtotal</span><b>{naira(t.subtotal)}</b></p>
              {t.discount > 0 && <p><span>Discount</span><b>-{naira(t.discount)}</b></p>}
              <p><span>Delivery</span><b>{t.delivery === 0 ? 'FREE' : naira(t.delivery)}</b></p>
              <p className="grand"><span>Total</span><b>{naira(t.total)}</b></p>
            </div>
            <Link className="btn primary full" to="/checkout">Checkout securely</Link>
            <button className="btn wa full" onClick={() => {
              const lines = cart.map(i => `• ${i.name} (${i.size}, ${i.color}) x${i.qty} — ${naira(i.price * i.qty)}`).join('\n')
              window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Hello VELVET THREAD, I want to order:\n${lines}\nTotal: ${naira(t.total)}`)}`, '_blank')
            }}>Order on WhatsApp</button>
          </CardContent></Card>
        </div>
      )}
    </main></Layout>
  )
}

export function CheckoutPage() {
  const [cart, setCart] = useCart()
  const [orders, setOrders] = useOrders()
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: 'Lagos, Nigeria', note: '' })
  const [done, setDone] = useState(null)
  const t = totals(cart, (() => { try { return localStorage.getItem('vt-promo') === 'STACK10' } catch { return false } })())
  const place = (method) => {
    const order = { ref: 'VT-' + Math.random().toString(36).slice(2, 8).toUpperCase(), items: cart, total: t.total, method, customer: form, status: 'Confirmed', date: new Date().toLocaleString() }
    setOrders(prev => [order, ...prev]); setDone(order); setCart([])
  }
  if (done) return (
    <Layout><main className="shop"><Card className="mx-auto max-w-xl"><CardContent className="pt-8 text-center">
      <div className="check">✓</div>
      <h2>Order confirmed!</h2>
      <p>Reference <b>{done.ref}</b> · {naira(done.total)} · {done.method}</p>
      <div className="track">{['Confirmed', 'Packed', 'Shipped', 'Delivered'].map((s, i) => (
        <div key={s} className={i === 0 ? 'step done' : 'step'}><span>{i === 0 ? '✓' : i + 1}</span>{s}</div>))}
      </div>
      <Link className="btn primary full" to={`/track?ref=${done.ref}`}>Track my order</Link>
      <Link className="btn ghost-dark full" to="/shop">Keep shopping</Link>
    </CardContent></Card></main></Layout>
  )
  return (
    <Layout><main className="shop">
      <Breadcrumb items={['Home', 'Bag', 'Checkout']} />
      <h2 style={{ marginTop: 14 }}>Checkout</h2>
      {cart.length === 0 ? <p className="empty">Your bag is empty. <Link to="/shop">Shop now</Link></p> : (
        <div className="grid gap-8 md:grid-cols-[1fr_380px]" style={{ marginTop: 24 }}>
          <form className="flex flex-col gap-4" onSubmit={e => { e.preventDefault(); place('Paystack (demo)') }}>
            <Alert title="Demo checkout">In production this opens Paystack for card/transfer. No real payment is taken here.</Alert>
            <div><Label>Full name</Label><Input required className="mt-2" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Phone / WhatsApp</Label><Input required className="mt-2" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Delivery address</Label><Input required className="mt-2" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
            <div><Label>City</Label>
              <Select className="mt-2 w-full" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}>
                {['Lagos, Nigeria', 'Abuja, Nigeria', 'Houston, USA', 'New York, USA', 'Atlanta, USA', 'Los Angeles, USA', 'Port Harcourt, Nigeria', 'Other'].map(c => <option key={c}>{c}</option>)}
              </Select></div>
            <div><Label>Order note (optional)</Label><Textarea className="mt-2" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} /></div>
            <Button type="submit" size="lg">Pay {naira(t.total)} — Card / Paystack</Button>
            <Button type="button" variant="outline" size="lg" onClick={() => place('Pay on delivery')}>Pay on delivery (Lagos) / COD where available</Button>
          </form>
          <Card><CardHeader><CardTitle>Summary</CardTitle></CardHeader><CardContent>
            {cart.map(i => <p key={i.key} className="flex justify-between py-1 text-sm"><span>{i.name} ×{i.qty}</span><b>{naira(i.price * i.qty)}</b></p>)}
            <Separator className="my-4" />
            <div className="totals">
              <p><span>Subtotal</span><b>{naira(t.subtotal)}</b></p>
              {t.discount > 0 && <p><span>STACK10 discount</span><b>-{naira(t.discount)}</b></p>}
              <p><span>Delivery</span><b>{t.delivery === 0 ? 'FREE' : naira(t.delivery)}</b></p>
              <p className="grand"><span>Total</span><b>{naira(t.total)}</b></p>
            </div>
          </CardContent></Card>
        </div>
      )}
    </main></Layout>
  )
}

export function AdminPage() {
  const [products, setProducts] = useProducts()
  const [orders, setOrders] = useOrders()
  const [form, setForm] = useState({ name: '', price: '', cat: 'Women' })
  return (
    <Layout><main className="shop">
      <Breadcrumb items={['Home', 'Admin']} />
      <h2 style={{ marginTop: 14 }}>Store admin</h2>
      <p className="meta">Demo dashboard — data saves in your browser. Production uses Supabase + auth.</p>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', marginTop: 20 }}>
        {[
          ['Revenue', naira(orders.reduce((s, o) => s + o.total, 0))],
          ['Orders', orders.length],
          ['Products', products.length],
          ['Avg. order', orders.length ? naira(Math.round(orders.reduce((s, o) => s + o.total, 0) / orders.length)) : '₦0'],
        ].map(([label, value]) => (
          <Card key={label}><CardHeader><CardDescription>{label}</CardDescription><CardTitle style={{ fontSize: 28 }}>{value}</CardTitle></CardHeader></Card>
        ))}
      </div>
      <div className="admin-grid" style={{ marginTop: 28 }}>
        <form onSubmit={e => {
          e.preventDefault(); if (!form.name || !form.price) return
          setProducts(prev => [{ id: Date.now(), name: form.name, cat: form.cat, price: Number(form.price), old: null, img: img('photo-1445205170230-053b83016050'), tag: 'New', rating: 5.0, colors: ['Standard'] }, ...prev])
          setForm({ name: '', price: '', cat: 'Women' })
        }}>
          <h3>Add product</h3>
          <Input placeholder="Product name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Price (₦)" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
          <Select value={form.cat} onChange={e => setForm({ ...form, cat: e.target.value })}>
            {CATS.slice(1).map(c => <option key={c}>{c}</option>)}
          </Select>
          <Button type="submit">Add to store</Button>
          <Separator />
          <h3>Catalog</h3>
          {products.slice(0, 6).map(p => (
            <div key={p.id} className="order-row"><span>{p.name}</span><span>{naira(p.price)}</span>
              <button className="remove" onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))}>Delete</button></div>
          ))}
        </form>
        <div>
          <h3>Orders</h3>
          {orders.length === 0 ? <p className="meta">No orders yet — place a test order from checkout.</p> : (
            <Table columns={['Reference', 'Customer', 'Items', 'Total', 'Method', 'Status']}
              rows={orders.map(o => [o.ref, o.customer.name || 'Guest', o.items.length, naira(o.total), o.method,
                <Select key={o.ref} value={o.status} onChange={e => setOrders(prev => prev.map(x => x.ref === o.ref ? { ...x, status: e.target.value } : x))}>
                  {['Confirmed', 'Packed', 'Shipped', 'Delivered'].map(s => <option key={s}>{s}</option>)}
                </Select>])} />
          )}
        </div>
      </div>
    </main></Layout>
  )
}

export function AboutPage() {
  return (
    <Layout>
      <section className="hero" style={{ minHeight: '52vh' }}>
        <img src={img('photo-1441984904996-e0b6ba687e04')} alt="Velvet Thread store" />
        <div className="hero-copy"><p className="eyebrow">Our story</p><h1 style={{ fontSize: 'clamp(42px,7vw,76px)' }}>Houston × Lagos-born.<br /><em>World-worn.</em></h1></div>
      </section>
      <main className="shop">
        <div className="grid gap-8 md:grid-cols-3">
          {[['The craft', 'Small-batch pieces, premium fabrics, tailoring that respects the body wearing it.'],
            ['The promise', 'Honest prices, fast tracked delivery, and size exchanges without drama.'],
            ['The future', 'Ankara fusion meets American streetwear, global shipping, and a store experience built like a product.'],
          ].map(([t, b]) => <Card key={t}><CardHeader><CardTitle>{t}</CardTitle></CardHeader><CardContent><p className="text-sm leading-relaxed text-muted-foreground">{b}</p></CardContent></Card>)}
        </div>
        <Separator className="my-10" />
        <h2>Meet the team</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
          {[['Adaeze', 'Creative Director', 'AO'], ['Tunde', 'Head of Operations', 'TB'], ['Fatima', 'Customer Experience', 'FS']].map(([n, r, i]) => (
            <Card key={n}><CardHeader><div className="flex items-center gap-3"><Avatar fallback={i} /><div><CardTitle>{n}</CardTitle><CardDescription>{r}</CardDescription></div></div></CardHeader></Card>
          ))}
        </div>
        <div className="mt-10 text-center"><Link className="btn primary" to="/shop">Shop the collection</Link></div>
      </main>
    </Layout>
  )
}

export function LookbookPage() {
  const shots = [
    ['photo-1515886657613-9f3515b0c78f', 'City Muse'], ['photo-1529139574466-a303027c1d8b', 'Ankara Fusion'],
    ['photo-1496747611176-843222e1e57c', 'Ivory Hour'], ['photo-1483985988355-763728e1935b', 'Weekend Edit'],
    ['photo-1445205170230-053b83016050', 'The Rail'], ['photo-1434389677669-e08b4cac3105', 'Soft Layers'],
  ]
  return (
    <Layout><main className="shop">
      <Breadcrumb items={['Home', 'Lookbook']} />
      <h2 style={{ marginTop: 14 }}>Lookbook — New Season</h2>
      <div className="grid">
        {shots.map(([id, title]) => (
          <Link key={id} to="/shop" className="card-img block" style={{ borderRadius: 22 }}>
            <img src={img(id)} alt={title} loading="lazy" />
            <span className="quick-label" style={{ opacity: 1, transform: 'translate(-50%,0)' }}>{title} — shop now</span>
          </Link>
        ))}
      </div>
    </main></Layout>
  )
}

export function WishlistPage() {
  const [products] = useProducts()
  const [wish] = useWish()
  const items = products.filter(p => wish.includes(p.id))
  return (
    <Layout><main className="shop">
      <Breadcrumb items={['Home', 'Wishlist']} />
      <h2 style={{ marginTop: 14 }}>Wishlist</h2>
      {items.length === 0
        ? <p className="empty">Nothing saved yet. Tap ♡ on any product. <Link to="/shop">Browse styles</Link></p>
        : <div className="grid">{items.map(p => <ProductCard key={p.id} p={p} />)}</div>}
    </main></Layout>
  )
}

export function TrackPage() {
  const [params] = useSearchParams()
  const [orders] = useOrders()
  const [ref, setRef] = useState(params.get('ref') || '')
  const [searched, setSearched] = useState(Boolean(params.get('ref')))
  const order = orders.find(o => o.ref.toLowerCase() === ref.trim().toLowerCase())
  const steps = ['Confirmed', 'Packed', 'Shipped', 'Delivered']
  const current = order ? steps.indexOf(order.status) : -1
  return (
    <Layout><main className="shop">
      <Breadcrumb items={['Home', 'Track order']} />
      <h2 style={{ marginTop: 14 }}>Track your order</h2>
      <form className="mt-6 flex max-w-lg gap-3" onSubmit={e => { e.preventDefault(); setSearched(true) }}>
        <Input placeholder="Order reference e.g. VT-ABC123" value={ref} onChange={e => setRef(e.target.value)} />
        <Button type="submit">Track</Button>
      </form>
      {searched && !order && <Alert title="Not found" className="mt-6 max-w-lg">No order with that reference on this device. Check the reference from your confirmation.</Alert>}
      {order && (
        <Card className="mt-6 max-w-2xl"><CardHeader>
          <CardTitle>{order.ref}</CardTitle>
          <CardDescription>{order.customer.name} · {order.customer.city} · {naira(order.total)} · {order.method}</CardDescription>
        </CardHeader><CardContent>
          <div className="track">{steps.map((s, i) => (
            <div key={s} className={i <= current ? 'step done' : 'step'}><span>{i <= current ? '✓' : i + 1}</span>{s}</div>))}
          </div>
          <Progress value={((current + 1) / steps.length) * 100} />
          <Separator className="my-5" />
          {order.items.map(i => <p key={i.key} className="flex justify-between py-1 text-sm"><span>{i.name} ({i.size}) ×{i.qty}</span><b>{naira(i.price * i.qty)}</b></p>)}
        </CardContent></Card>
      )}
    </main></Layout>
  )
}

export function NotFoundPage() {
  return (
    <Layout><main className="shop text-center">
      <h2 style={{ fontSize: 64 }}>404</h2>
      <p className="empty">This page went out of style.</p>
      <Link className="btn primary" to="/">Back home</Link>
    </main></Layout>
  )
}
