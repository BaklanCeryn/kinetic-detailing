import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { studio, services, vehicles, estimate, money } from './studio'
import './style.css'

const tel = studio.phone.replaceAll(' ', '')
const links = [
  ['services', 'Послуги'],
  ['calculator', 'Калькулятор'],
  ['steps', 'Етапи роботи'],
  ['contacts', 'Контакти'],
]
const paths = {
  target: 'M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16M12 1v6m0 10v6M1 12h6m10 0h6',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M5 19 19 5M5 5h14v14',
  menu: 'M2 8h20M2 16h20',
  close: 'M4 4l16 16M4 20 20 4',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  phone: 'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q4 18 3 6q0-3 1-3Z',
  pin: 'M19 10q0 4-7 12Q5 14 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
}
function Icon({ id = 'arrow', size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[id]} />
    </svg>
  )
}
function Logo() {
  return (
    <a href="#top" className="logo">
      <img src="/icon.svg" width="43" height="28" alt="" />
      KINETIC
    </a>
  )
}
function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header
      id="top"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Logo />
        <button
          className="toggle"
          aria-label="Меню"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <Icon id={open ? 'close' : 'menu'} size={26} />
        </button>
        <nav id="nav" className={open ? 'open' : ''}>
          {links.map(([id, name]) => (
            <a href={'#' + id} key={id} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-7">
          <a className="phone" href={'tel:' + tel}>
            <Icon id="phone" size={18} />
            {studio.phone}
          </a>
          <a
            href="#calculator"
            className="outlineBtn"
            onClick={() => setOpen(false)}
          >
            Записатися <Icon id="up" size={17} />
          </a>
        </div>
      </div>
    </header>
  )
}
function moveLight(event) {
  if (
    event.pointerType !== 'mouse' ||
    !window.matchMedia(
      '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
    ).matches
  )
    return
  const hero = event.currentTarget
  const rect = hero.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  hero.style.setProperty(
    '--tilt',
    `translate(${(x - 0.5) * 18}px, ${(y - 0.5) * 12}px) rotateX(${(0.5 - y) * 1.6}deg) rotateY(${(x - 0.5) * 2}deg)`,
  )
  hero.style.setProperty(
    '--light',
    `translate(${x * rect.width}px, ${y * rect.height}px)`,
  )
}

function Hero({ addService }) {
  const [slide, setSlide] = useState(0)
  const [exploring, setExploring] = useState(false)
  const [zone, setZone] = useState(null)
  const { slides } = studio
  return (
    <section
      className={exploring ? 'hero exploring' : 'hero'}
      onPointerMove={exploring ? undefined : moveLight}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty('--tilt')}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setZone(null)
      }}
    >
      <div className="scene">
        <div className="camera">
          {slides.map(({ src, alt }, index) => (
            <img
              key={src}
              className="cover"
              aria-hidden={index !== slide}
              src={src}
              srcSet={`${src.replace('.webp', '-832.webp')} 832w, ${src} 1536w`}
              sizes="(max-width: 760px) 114vw, 100vw"
              width="1536"
              height="864"
              fetchPriority={index === 0 ? 'high' : 'low'}
              alt={alt}
            />
          ))}
        </div>
      </div>
      <div className="glint" />
      <div className="wrap relative">
        <div className="eyebrow">
          <Icon id="pin" size={17} /> {studio.city}, Україна
        </div>
        <h1>
          Детейлінг
          <br />
          <span>авто та мото</span>
        </h1>
        <p>
          Відновлюємо блиск і захищаємо покриття.
          <br />
          Від глибокої хімчистки до бронювання плівкою.
        </p>
        <a className="cta" href="#calculator">
          Розрахувати вартість <Icon />
        </a>
        <div className="base">
          <dl className="flex">
            {studio.stats.map(([number, unit, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {number}
                  <span>{unit}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="gallery glass">
            <button
              className="zones-toggle"
              aria-pressed={exploring}
              onClick={() => {
                setExploring(!exploring)
                setZone(null)
              }}
            >
              <Icon id="target" size={18} />
              Зони захисту
            </button>
            <div aria-live="polite">
              0{slide + 1} <i /> <b>0{slides.length}</b>
            </div>
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                aria-label={dir < 0 ? 'Попереднє фото' : 'Наступне фото'}
                onClick={() => {
                  setZone(null)
                  setSlide((i) => (i + dir + slides.length) % slides.length)
                }}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
      </div>
      {exploring && (
        <div className="scene overlay">
          <div className="markers">
            {slides[slide].zones.map((point) => (
              <button
                key={point.name}
                className="marker"
                style={{ left: point.x + '%', top: point.y + '%' }}
                aria-label={point.name}
                aria-expanded={zone === point}
                onClick={() => setZone(zone === point ? null : point)}
              />
            ))}
          </div>
        </div>
      )}
      {zone && (
        <div className="zone-card glass">
          <button aria-label="Закрити" onClick={() => setZone(null)}>
            <Icon id="close" />
          </button>
          <strong>{zone.name}</strong>
          <p>{zone.description}</p>
          <a
            href="#calculator"
            onClick={() => {
              addService(zone.service)
              setZone(null)
            }}
          >
            Додати в калькулятор <Icon />
          </a>
        </div>
      )}
    </section>
  )
}
function Title({ num, children }) {
  return (
    <h2>
      <span>/{num}</span>
      {children}
    </h2>
  )
}
function mask(value) {
  let n = value.replace(/\D/g, '')
  if (!n) return ''
  if (n.startsWith('380')) n = n.slice(3).replace(/^380|^0/, '')
  else if (n.startsWith('0')) n = n.slice(1)
  else if ('380'.startsWith(n)) n = ''
  return (
    '+380' +
    [n.slice(0, 2), n.slice(2, 5), n.slice(5, 7), n.slice(7, 9)]
      .filter(Boolean)
      .map((part) => ' ' + part)
      .join('')
  )
}
function Calculator({ selected, toggle }) {
  const [vehicle, choose] = useState(0)
  const [phone, setPhone] = useState('')
  const [state, set] = useState('')
  const { cost, hours, names } = estimate(vehicle, selected)
  const busy = state === 'busy'
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!selected.length) return set('empty')
    const name = form.elements.client.value.trim()
    set('busy')
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone: phone.replaceAll(' ', ''),
          vehicle,
          selected,
        }),
      })
      if (!response.ok) throw Error()
      set((await response.json()).demo ? 'demo' : 'sent')
      setPhone('')
      form.elements.client.value = ''
    } catch {
      set('error')
    }
  }
  return (
    <section id="calculator" className="section wrap">
      <Title num="02">Калькулятор вартості</Title>
      <form
        onSubmit={submit}
        onChange={() => set('')}
        className="grid lg:grid-cols-2 gap-8 lg:gap-16"
      >
        <fieldset disabled={busy}>
          <legend>Оберіть транспорт</legend>
          <div className="grid grid-cols-3 gap-2 mb-8">
            {vehicles.map(({ name }, i) => (
              <label className="vehicle" key={name}>
                <input
                  className="sr-only"
                  type="radio"
                  name="vehicle"
                  checked={vehicle === i}
                  onChange={() => choose(i)}
                />
                {name}
              </label>
            ))}
          </div>
          <fieldset>
            <legend>Оберіть послуги</legend>
            {services.map(({ name, price }, i) => (
              <label key={name} className="service flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selected.includes(i)}
                  onChange={() => toggle(i)}
                />
                {name}
                <strong className="ml-auto whitespace-nowrap">
                  {money(price * vehicles[vehicle].factor)}
                </strong>
              </label>
            ))}
          </fieldset>
          {state === 'empty' && !selected.length && (
            <p role="alert">Оберіть хоча б одну послугу.</p>
          )}
        </fieldset>
        <div className="panel">
          <div aria-live="polite">
            <div className="flex justify-between items-center gap-3">
              <h3>{money(cost)}</h3>
              <strong>≈ {hours} год</strong>
            </div>
            <p>
              {vehicles[vehicle].name} · {names || 'Послуги не вибрано'}
            </p>
          </div>
          <fieldset disabled={busy} className="grid gap-4">
            <label>
              Ім’я
              <input
                type="text"
                name="client"
                autoComplete="given-name"
                required
                pattern=".*\S.*\S.*"
                title="Введіть щонайменше два символи"
                maxLength={60}
                placeholder="Ваше ім’я"
              />
            </label>
            <label>
              Телефон
              <input
                type="tel"
                autoComplete="tel"
                required
                placeholder="+380 XX XXX XX XX"
                value={phone}
                pattern="\+380 [0-9]{2} [0-9]{3} [0-9]{2} [0-9]{2}"
                title="Введіть номер у форматі +380 XX XXX XX XX"
                onFocus={() => {
                  if (!phone) setPhone('+380')
                }}
                onChange={(e) => setPhone(mask(e.target.value))}
                onKeyDown={(e) => {
                  if (e.key === 'Backspace' && phone === '+380') {
                    e.preventDefault()
                    setPhone('')
                  }
                }}
              />
            </label>
            <button className="cta">
              {busy ? 'Надсилаємо…' : 'Залишити заявку'} <Icon />
            </button>
          </fieldset>
          <div role="status">
            {
              {
                demo: 'Демо: заявку надіслано в тестовому режимі. Дані не передано студії.',
                sent: 'Заявку надіслано! Зателефонуємо, щоб узгодити час.',
                error:
                  'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.',
              }[state]
            }
          </div>
        </div>
      </form>
    </section>
  )
}
function Footer() {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(tel)
      setStatus('Номер скопійовано')
    } catch {
      setStatus('Виділіть і скопіюйте номер вручну')
    }
    setTimeout(() => setStatus(''), 3000)
  }
  return (
    <footer id="contacts">
      <div className="wrap flex flex-wrap justify-between gap-7">
        <Logo />
        <div>
          {studio.city}, {studio.address}
          <p>{studio.hours}</p>
        </div>
        <div>
          <div className="flex items-center">
            <a className="phone" href={'tel:' + tel}>
              {studio.phone}
            </a>
            <button aria-label="Скопіювати номер" onClick={copy}>
              <Icon id="copy" />
            </button>
          </div>
          <div role="status">{status}</div>
        </div>
      </div>
    </footer>
  )
}
function App() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('awaiting-view')
          observer.unobserve(entry.target)
        }
      }
    })
    const items = document.querySelectorAll(
      '#services article, #calculator, #steps li',
    )
    for (const item of items) {
      if (item.getBoundingClientRect().top >= window.innerHeight) {
        item.classList.add('awaiting-view')
        observer.observe(item)
      }
    }
    return () => observer.disconnect()
  }, [])
  const [selected, select] = useState([])
  const addService = (i) =>
    select((list) => (list.includes(i) ? list : [...list, i]))
  const toggle = (i) =>
    select((list) =>
      list.includes(i) ? list.filter((x) => x !== i) : [...list, i],
    )
  return (
    <>
      <a className="skip" href="#main">
        Перейти до вмісту
      </a>
      <Header />
      <main id="main">
        <Hero addService={addService} />
        <section className="section wrap" id="services">
          <Title num="01">Наші послуги</Title>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ name, price, info }, i) => (
              <article key={name}>
                <a
                  className="flex flex-col grow"
                  href="#calculator"
                  aria-label={
                    name + ' — ' + money(price) + ' — додати до розрахунку'
                  }
                  onClick={() => addService(i)}
                >
                  <img
                    src={'/service' + i + '.webp'}
                    width="646"
                    height="417"
                    loading="lazy"
                    alt=""
                  />
                  <div className="p-5 flex flex-col grow">
                    <h3>{name}</h3>
                    <p>{info}</p>
                    <div className="service-price flex justify-between items-center mt-auto">
                      {money(price)} <Icon id="up" />
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm">
            Ціни для седана. Остаточну вартість узгодимо після огляду.
          </p>
        </section>
        <Calculator selected={selected} toggle={toggle} />
        <section className="section wrap" id="steps">
          <Title num="03">Етапи роботи</Title>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              [
                'Заявка',
                'Ви обираєте послуги, ми телефонуємо й домовляємося про час.',
              ],
              ['Огляд', 'Оглядаємо покриття та узгоджуємо ціну й термін.'],
              ['Детейлінг', 'Готуємо поверхні та виконуємо погоджені роботи.'],
              [
                'Повернення транспорту',
                'Разом перевіряємо результат і обговорюємо подальший догляд.',
              ],
            ].map(([name, desc], i) => (
              <li key={name}>
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
