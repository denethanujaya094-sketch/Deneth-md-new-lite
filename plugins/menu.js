let handler = async (m, { conn }) => {
let txt = `*╭─「 LITE BOT 」─*\n*│*\n*│ 👑 Owner:* .owner\n*│ ⚡ Speed:* .ping\n*│ 🖼️ DP:* .getpp\n*│*\n*│ ✅ Antidelete ON*\n*│ ✅ AntiViewOnce ON*\n*│ ✅ Always Online*\n*│ ✅ Auto Status View*\n*│ ✅ Auto Status Like*\n*│ ✅ Auto Read*\n*│*\n*│ 💰 RENT: .rentbot*\n*│ 🔒 MODE: .mode*\n*╰──────────────*`
await conn.sendMessage(m.chat, { text: txt })
}
handler.command = ['menu']
export default handler
