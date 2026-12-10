let handler = async (m, { conn }) => {
let who = m.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || m.key.participant || m.key.remoteJid
try {
  let pp = await conn.profilePictureUrl(who, 'image')
  await conn.sendMessage(m.chat, { image: { url: pp }, caption: `*DP of @${who.split('@')[0]}*`, mentions: [who] })
} catch { await conn.sendMessage(m.chat, { text: 'DP na!' }) }
}
handler.command = ['getpp', 'dp', 'pp']
export default handler
