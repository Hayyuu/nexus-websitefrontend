import { site, burgers, pizza, breakfast } from './site'

const pill = 'inline-flex min-h-12 items-center rounded-full px-5 text-lg font-extrabold sm:px-7'
const yellow = `${pill} bg-yellow text-ink hover:brightness-95`
const white = `${pill} text-white hover:bg-white/15`
const wrap = 'mx-auto flex max-w-[1120px] flex-col gap-8'
const h2 = 'text-[40px] font-bold leading-[1.1] text-red'
const card = 'scroll-mt-4 rounded-[28px] bg-white px-5 py-6'
const tel = `tel:${site.phone.replace(/[^+\d]/g, '')}`

function Photo({ src, label, className }) {
  const box = `w-full rounded-[18px] bg-sand ${className}`
  return src
    ? <img src={src} alt={label} className={`${box} object-cover`} />
    : <div className={`${box} flex items-center justify-center`}>{label}</div>
}

function Home() {
  const cards = [
    ['burgers', 'Cheese pull photo', 'Burgers', 'Choose one, two or three beef patties.'],
    ['pizza', 'Pizza photo', 'Pizza', 'Hot from the oven, made to share.'],
    ['breakfast', 'Lahsa photo', 'Yemeni breakfast', 'Full lahsa with tamis bread and Adani tea.'],
  ]
  return (
    <>
      <header className="rounded-b-[48px] bg-red px-6 pt-12 pb-20 text-white">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-10">
          <div className="flex flex-[1_1_320px] flex-col gap-5">
            <h1 className="text-[clamp(40px,11vw,64px)] font-extrabold leading-none">
              Hot, juicy,<br /><span className="text-yellow">stacked your way.</span>
            </h1>
            <p className="text-[21px]">Single, double or triple beef. Plus pizza, and now Yemeni breakfast.</p>
            <div className="flex flex-wrap gap-3">
              <a href="/menu.html" className={yellow}>See the menu</a>
              <a href={tel} className={`${white} border-2 border-white`}>Order by phone</a>
            </div>
          </div>
          <div className="flex-[1_1_320px] text-ink">
            <Photo src={site.photos.hero} label="Hero burger photo" className="h-64 sm:h-[380px]" />
          </div>
        </div>
      </header>
      <section className="px-6 py-16">
        <div className={wrap}>
          <h2 className={h2}>What we’re serving</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
            {cards.map(([key, label, title, text]) => (
              <article key={key} className="flex flex-col gap-2 rounded-[28px] bg-white p-4">
                <Photo src={site.photos[key]} label={label} className="h-[200px]" />
                <h3 className="mt-2 text-[26px] font-bold">{title}</h3>
                <p className="text-[17px]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-yellow px-6 py-16">
        <div className={wrap}>
          <h2 className={h2}>Bring the family</h2>
          <p className="max-w-[640px] text-[21px]">Weekends are for the kids. Eat in with us, or call ahead and take it home.</p>
        </div>
      </section>
      <section className="px-6 py-16">
        <div className={wrap}>
          <h2 className={h2}>Looking for the best burger in Addis?</h2>
          <p className="max-w-[640px] text-[21px]">Come taste ours. Nexus Burger serves beef burgers in Addis Ababa as a single, double or triple, so you choose how hungry you are.</p>
        </div>
      </section>
    </>
  )
}

function List({ id, title, items }) {
  return (
    <section id={id} className={card}>
      <h2 className={h2}>{title}</h2>
      {items.map(([name, price]) => (
        <div key={name} className="flex justify-between gap-4 border-t-2 border-dashed border-line py-3.5 text-lg">
          <strong>{name}</strong><span>{price}</span>
        </div>
      ))}
    </section>
  )
}

function Menu() {
  const row = 'grid grid-cols-[minmax(0,1fr)_repeat(3,54px)] gap-2 sm:grid-cols-[minmax(0,1fr)_repeat(3,64px)]'
  return (
    <>
      <header className="rounded-b-[48px] bg-red px-6 pt-8 pb-12 text-center text-white">
        <h1 className="mb-4 text-[clamp(40px,11vw,56px)] font-extrabold">Our Menu</h1>
        <div className="flex flex-wrap justify-center gap-2">
          {['Burgers', 'Pizza', 'Breakfast'].map((t) => <a key={t} href={`#${t.toLowerCase()}`} className={yellow}>{t}</a>)}
        </div>
      </header>
      <div className="px-4 py-16 sm:px-6">
        <div className={wrap}>
          <section id="burgers" className={card}>
            <h2 className={h2}>Burgers</h2>
            <div className={`${row} pt-4 pb-2 text-center text-sm font-extrabold sm:text-base`}>
              <span /><span>Single</span><span>Double</span><span>Triple</span>
            </div>
            {burgers.map(([name, ...prices]) => (
              <div key={name} className={`${row} border-t-2 border-dashed border-line py-4 text-base sm:text-lg`}>
                <strong>{name}</strong>
                {prices.map((p, i) => <span key={i} className="text-center">{p}</span>)}
              </div>
            ))}
          </section>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
            <List id="pizza" title="Pizza" items={pizza} />
            <List id="breakfast" title="Yemeni breakfast" items={breakfast} />
          </div>
        </div>
      </div>
    </>
  )
}

export default function App({ page }) {
  return (
    <>
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-red px-4 py-3 sm:px-6">
        <a href="/"><img src="/logo.png" alt="Nexus Burger home" width="72" height="72" className="rounded-full" /></a>
        <div className="flex flex-wrap items-center gap-2">
          <a href="/" className={white}>Home</a>
          <a href="/menu.html" className={white}>Menu</a>
          <a href={tel} className={yellow}>Call to order</a>
        </div>
      </nav>
      <main>{page === 'menu' ? <Menu /> : <Home />}</main>
      <footer className="bg-ink px-6 py-10 text-center text-lg text-white">
        <strong className="text-[28px] text-yellow">NEXUS BURGER</strong>
        <div>{site.area}, Addis Ababa · {site.phone} · {site.hours}</div>
        <div>Follow us on TikTok {site.tiktok}</div>
      </footer>
    </>
  )
}
