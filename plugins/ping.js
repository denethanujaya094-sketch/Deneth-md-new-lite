let handler = async (m, { conn }) => {
let start = Date.now()
let msg = await conn.sendMessage(m.chat, { text: 'Testing...' })
let speed = Date.now() - start
await conn.sendMessage(m.chat, { text: `*⚡ PING: ${speed}ms*`, edit: msg.key })
}
handler.command = ['ping']
export default handler
