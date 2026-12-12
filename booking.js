import { estimate, money, vehicles, services } from './src/studio.js'
import { setTimeout as delay } from 'node:timers/promises'

export function booking({ VITE_TG_BOT_TOKEN: token, VITE_TG_CHAT_ID: chat }) {
  return async (req, res) => {
    function reply(status, demo = false) {
      res.writeHead(status, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ demo }))
    }
    if (req.method !== 'POST') return reply(405)
    if (!req.headers['content-type']?.startsWith('application/json'))
      return reply(415)
    let raw = ''
    try {
      req.setEncoding('utf8')
      for await (const chunk of req) {
        raw += chunk
        if (raw.length > 2048) return reply(413)
      }
      const { name, phone, vehicle, selected } = JSON.parse(raw)
      if (
        typeof name !== 'string' ||
        !/^[^\r\n]{2,60}$/u.test(name.trim()) ||
        typeof phone !== 'string' ||
        !/^\+380\d{9}$/.test(phone) ||
        !Number.isInteger(vehicle) ||
        !vehicles[vehicle] ||
        !Array.isArray(selected) ||
        !selected.length ||
        new Set(selected).size !== selected.length ||
        selected.some((i) => !Number.isInteger(i) || !services[i])
      )
        return reply(400)
      if (!token || !chat) {
        await delay(850)
        return reply(200, true)
      }
      const { cost, hours, names } = estimate(vehicle, selected)
      const text = [
        'KINETIC • Заявка',
        name.trim(),
        phone,
        vehicles[vehicle].name,
        names,
        money(cost),
        hours + ' год',
      ].join('\n')
      const result = await fetch(
        'https://api.telegram.org/bot' + token + '/sendMessage',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chat, text }),
          signal: AbortSignal.timeout(10000),
        },
      )
      return reply(result.ok && (await result.json()).ok ? 200 : 502)
    } catch (error) {
      return reply(error instanceof SyntaxError ? 400 : 502)
    }
  }
}
