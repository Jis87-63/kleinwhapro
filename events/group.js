const { appendLog } = require('../database/store');

async function onGroupParticipantsUpdate(ctx, update) {
  const { id, participants, action } = update;
  const mention = participants?.[0];

  if (!mention) return;

  if (action === 'add') {
    await ctx.sock.sendMessage(id, { text: `👋 Bem-vindo(a), @${mention.split('@')[0]}!`, mentions: [mention] });
  }

  if (action === 'remove') {
    await ctx.sock.sendMessage(id, { text: `😢 @${mention.split('@')[0]} saiu do grupo.`, mentions: [mention] });
  }

  await appendLog('group-participants', update);
}

module.exports = { onGroupParticipantsUpdate };
