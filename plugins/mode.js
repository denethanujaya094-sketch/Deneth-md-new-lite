import fs from 'fs'
let handler = async (m, { conn, args, usedPrefix }) => {
if(!args[0]) return m.reply(`Current: ${JSON.parse(fs.readFileSync('./mode.json')).mode}\nUse: ${usedPrefix}mode private / public`)
let mode = args[0].toLowerCase()
fs.writeFileSync('./mode.json', JSON.stringify({ mode }, null, 2))
await conn.sendMessage(m.chat, { text: mode == 'private' ? `*🔒 MODE: PRIVATE*` : `*🌐 MODE: PUBLIC*` })
}
handler.command = ['mode']
export default handler
