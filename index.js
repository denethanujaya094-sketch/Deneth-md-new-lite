import './config.js'
import { makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } from '@whiskeysockets/baileys'
import pino from 'pino'
import fs from 'fs'

let plugins = {}
async function loadPlugins() {
  let files = fs.readdirSync('./plugins').filter(f => f.endsWith('.js'))
  for (let f of files) {
    let mod = await import(`./plugins/${f}?update=${Date.now()}`)
    plugins[f] = mod.default
  }
}
await loadPlugins()

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({ version, logger: pino({ level: 'silent' }), printQRInTerminal: true, auth: state, markOnlineOnConnect: global.alwaysOnline })
  sock.ev.on('creds.update', saveCreds)

  if (!sock.authState.creds.registered) {
    let number = process.env.PAIR_NUMBER || global.owner[0]
    setTimeout(async () => {
      let code = await sock.requestPairingCode(number)
      console.log('PAIRING CODE:', code)
    }, 3000)
  }

  sock.ev.on('messages.upsert', async ({ messages }) => {
    let m = messages[0]
    if (!m.message || m.key.fromMe) return
    let sender = m.key.participant || m.key.remoteJid
    let text = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || ''
    if (global.autoRead) await sock.readMessages([m.key])
    if (m.key.remoteJid === 'status@broadcast') {
      if (global.autoStatusView) await sock.readMessages([m.key])
      if (global.autoStatusLike) { try { await sock.sendMessage(m.key.remoteJid, { react: { text: global.autoStatusLike, key: m.key } }) } catch {} }
      return
    }
    if (m.message.viewOnceMessageV2 || m.message.viewOnceMessage) {
      if (global.antiviewonce) {
        let msg = m.message.viewOnceMessageV2?.message || m.message.viewOnceMessage?.message
        await sock.sendMessage(m.key.remoteJid, msg)
      }
    }
    let modeData = JSON.parse(fs.readFileSync('./mode.json'))
    let isOwner = sender.split('@')[0] == global.owner[0]
    let rents = JSON.parse(fs.readFileSync('./rent.json'))
    let isRented = rents.some(v => v.number == sender.split('@')[0])
    if (modeData.mode == 'private' && !isOwner && !isRented) return
    if (!text.startsWith('.')) return
    let args = text.slice(1).trim().split(' ')
    let cmd = args.shift().toLowerCase()
    for (let p in plugins) {
      let h = plugins[p]
      if (h.command && h.command.includes(cmd)) {
        await h(m, { conn: sock, args, usedPrefix: '.' })
      }
    }
  })

  sock.ev.on('messages.delete', async ({ keys }) => {
    if (!global.antidelete) return
    for (let k of keys) {
      await sock.sendMessage(k.remoteJid, { text: `🗑️ *Antidelete:* Kawru hari msg ekak delete kala!` })
    }
  })

  sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
    if (connection === 'close') {
      if (lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) start()
    }
  })
}
start()
