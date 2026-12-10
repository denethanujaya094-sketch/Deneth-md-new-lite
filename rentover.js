import fs from 'fs'
let handler = async (m, { conn, args, usedPrefix }) => {
if(!args[0]) return m.reply(`Use: ${usedPrefix}rentover 947xxxxxxxx`)
let number = args[0]
let rents = JSON.parse(fs.readFileSync('./rent.json'))
let index = rents.findIndex(v => v.number == number)
if(index == -1) return m.reply('Me number eka rent eke na!')
rents.splice(index, 1)
fs.writeFileSync('./rent.json', JSON.stringify(rents, null, 2))
await conn.sendMessage(m.chat, { text: `*🛑 RENT OVER*\n\n📞 Number: ${number}\n🤖 Bot eka OFF una!` })
}
handler.command = ['rentover']
export default handler
