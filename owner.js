let handler = async (m, { conn }) => {
let txt = `*╭─「 OWNER 」─*\n*│*\n*│ 👑 Name: ${global.ownerName}*\n*│ 📞 Number: wa.me/${global.ownerNumber}*\n*│ 📍 From: Sri Lanka*\n*│ 🤖 Bot: ${global.botname}*\n*╰──────────────*`
await conn.sendMessage(m.chat, { text: txt })
}
handler.command = ['owner']
export default handler
