import fs from 'fs'
let handler = async (m, { conn }) => {
let rents = JSON.parse(fs.readFileSync('./rent.json'))
if(rents.length == 0) return m.reply('Thama kawuruth rent aran na.')
let txt = `*╭─「 RENT LIST 」─*\n`
rents.forEach((v, i) => { txt += `*│ ${i+1}. ${v.number} - ${v.code} | ${v.days} Days*\n` })
txt += `*╰──────────────*`
await conn.sendMessage(m.chat, { text: txt })
}
handler.command = ['rentlist']
export default handler
