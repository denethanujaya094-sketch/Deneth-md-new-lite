import fs from 'fs'
let handler = async (m, { conn, args, usedPrefix }) => {
if(!args[0]) return m.reply(`Use: ${usedPrefix}rentbot 947xxxxxxxx 30`)
let number = args[0], days = args[1] || 30
let code = 'LITE-' + Math.random().toString(36).slice(2,8).toUpperCase()
let rents = JSON.parse(fs.readFileSync('./rent.json'))
rents.push({ number, code, days, date: Date.now(), status: 'active' })
fs.writeFileSync('./rent.json', JSON.stringify(rents, null, 2))
await conn.sendMessage(m.chat, { text: `*✅ RENT SUCCESS*\n\n📞 Number: ${number}\n📅 Days: ${days}\n🔑 Code: ${code}` })
}
handler.command = ['rentbot']
export default handler
