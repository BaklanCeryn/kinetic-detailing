import test from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { booking } from './booking.js'

const data = {
  name: 'Тест',
  phone: '+380671234567',
  selected: [0, 2],
  vehicle: 1,
}
async function send(body) {
  const req = Readable.from([JSON.stringify(body)])
  req.method = 'POST'
  req.headers = { 'content-type': 'application/json' }
  let status
  const res = {
    writeHead(code) {
      status = code
    },
    end() {},
  }
  await booking({ VITE_TG_BOT_TOKEN: 'test', VITE_TG_CHAT_ID: 'chat' })(
    req,
    res,
  )
  return status
}
test('Telegram payload and delivery failure', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ ok: true }),
  )
  assert.equal(await send(data), 200)
  const [url, options] = mock.mock.calls[0].arguments
  assert.equal(url, 'https://api.telegram.org/bottest/sendMessage')
  const message = JSON.parse(options.body)
  assert.equal(message.chat_id, 'chat')
  assert.match(
    message.text,
    /Тест\n\+380671234567\nКросовер\nПолірування, Хімчистка\n11\s250 ₴\n18 год/,
  )
  mock.mock.mockImplementation(async () => Response.json({ ok: false }))
  assert.equal(await send(data), 502)
  for (const change of [
    { phone: '123' },
    { vehicle: 4 },
    { selected: [] },
    { selected: [1, 1] },
  ])
    assert.equal(await send({ ...data, ...change }), 400)
  assert.equal(mock.mock.callCount(), 2)
})

