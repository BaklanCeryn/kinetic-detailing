const optics = {
  name: 'Оптика',
  description: 'Прозора плівка 200 мкм захищає фари від сколів.',
  service: 3,
}
const coating = {
  name: 'Лакофарбове покриття',
  description: 'Кераміка 9H додає блиску й полегшує миття.',
  service: 1,
}
const interior = {
  name: 'Салон',
  description: 'Глибока хімчистка видаляє плями та запахи із сидінь.',
  service: 2,
}
const polish = {
  name: 'Полірування кузова',
  description: 'Усуваємо дрібні подряпини та відновлюємо блиск лаку.',
  service: 0,
}

export const studio = {
  slides: [
    {
      src: '/images/porsche.webp',
      alt: 'Чорний Porsche 911 у студії з жовтим підсвічуванням',
      zones: [
        { ...optics, x: 55, y: 38 },
        { ...coating, x: 72, y: 48 },
        { ...interior, x: 64, y: 18 },
      ],
    },
    {
      src: '/images/bike.webp',
      alt: 'Чорний спортбайк під студійним світлом',
      zones: [
        { ...optics, x: 55, y: 36 },
        { ...coating, x: 72, y: 49 },
        {
          name: 'Вітрове скло',
          description:
            'Захищаємо скло від піску й дрібних камінців прозорою плівкою.',
          service: 3,
          x: 62,
          y: 16,
        },
      ],
    },
    {
      src: '/images/polish.webp',
      alt: 'Відбиття світла на відполірованому чорному кузові',
      zones: [
        { ...polish, x: 54, y: 48 },
        { ...coating, x: 72, y: 60 },
        { ...interior, x: 61, y: 23 },
      ],
    },
    {
      src: '/images/bumper.webp',
      alt: 'Передній бампер і фара чорного спорткара',
      zones: [
        { ...optics, x: 60, y: 38 },
        { ...coating, x: 72, y: 21 },
        {
          name: 'Передній бампер',
          description: 'Плівка 200 мкм захищає бампер від сколів і подряпин.',
          service: 3,
          x: 68,
          y: 61,
        },
      ],
    },
  ],
  city: 'Київ',
  address: 'вул. Новокостянтинівська, 15',
  phone: '+380 67 123 45 67',
  hours: 'Пн–Сб, 09:00–19:00',
  stats: [
    ['1 200', '+', 'Готових проєктів'],
    ['7', '+', 'Років досвіду'],
    ['4.9', '★', 'Оцінка в Google'],
  ],
}

export const vehicles = [
  { name: 'Седан', factor: 1 },
  { name: 'Кросовер', factor: 1.25 },
  { name: 'Мотоцикл', factor: 0.6 },
]
export const services = [
  {
    name: 'Полірування',
    price: 5000,
    hours: 8,
    info: 'Прибираємо дрібні подряпини й повертаємо лаку глибокий блиск.',
  },
  {
    name: 'Керамічне покриття',
    price: 8000,
    hours: 12,
    info: 'Захищаємо лак від бруду й води, щоб мити техніку було легше.',
  },
  {
    name: 'Хімчистка',
    price: 4000,
    hours: 6,
    info: 'Очищаємо шкіру, текстиль і пластик від плям та запахів.',
  },
  {
    name: 'Антигравійна плівка',
    price: 16000,
    hours: 16,
    info: 'Захищаємо вразливі ділянки кузова прозорою плівкою від сколів і подряпин.',
  },
]
export function estimate(vehicle, selected) {
  const { factor } = vehicles[vehicle]
  const items = selected.map((i) => services[i])
  return {
    cost: items.reduce((sum, s) => sum + s.price * factor, 0),
    hours: Math.ceil(items.reduce((sum, s) => sum + s.hours, 0) * factor),
    names: items.map((s) => s.name).join(', '),
  }
}
export const money = (n) => n.toLocaleString('uk-UA') + ' ₴'
