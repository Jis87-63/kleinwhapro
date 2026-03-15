const config = require('../config');
const { appendLog, saveUser } = require('../database/store');

async function onMessageUpsert(ctx, payload) {
  const { messages } = payload;
  const msg = messages?.[0];
  if (!msg?.message || msg.key.fromMe) return;

  const from = msg.key.remoteJid;
  const sender = msg.key.participant || msg.key.remoteJid;
  const isGroup = from.endsWith('@g.us');
  const body =
    msg.message.conversation ||
    msg.message.extendedTextMessage?.text ||
    msg.message.imageMessage?.caption ||
    msg.message.videoMessage?.caption ||
    '';

  await saveUser(sender.split('@')[0], {
    ultimoContato: Date.now(),
    nome: msg.pushName || 'Sem nome'
  });

  await appendLog('message', { from, sender, body });

  if (from === 'status@broadcast') {
    await ctx.sock.sendMessage(sender, { text: `Status detectado de ${sender.split('@')[0]}.` });
    return;
  }

  if (!body.startsWith(config.prefix)) return;

  const [rawCommand, ...args] = body.slice(config.prefix.length).trim().split(/\s+/);
  const commandName = rawCommand.toLowerCase();
  const command = ctx.commands.get(commandName);
  if (!command) return;

  await command.execute({
    sock: ctx.sock,
    msg,
    from,
    sender,
    args,
    commandName,
    isGroup,
    ctx
  });
}

module.exports = { onMessageUpsert };
