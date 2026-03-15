const { saveGroup } = require('../database/store');
const { isOwner } = require('../utils/helpers');

async function groupAdminPlaceholder({ sock, from, commandName, isGroup }) {
  if (!isGroup) {
    await sock.sendMessage(from, { text: 'Este comando só funciona em grupos.' });
    return;
  }
  await sock.sendMessage(from, { text: `Comando ${commandName} recebido. Customize a lógica no arquivo /commands/${commandName}.js.` });
}

async function toggleGroupFeature({ sock, from, commandName, args, isGroup }) {
  if (!isGroup) {
    await sock.sendMessage(from, { text: 'Este comando só funciona em grupos.' });
    return;
  }
  const mode = (args[0] || '').toLowerCase();
  if (!['on', 'off'].includes(mode)) {
    await sock.sendMessage(from, { text: `Uso: -${commandName} on/off` });
    return;
  }
  await saveGroup(from, { [commandName]: mode === 'on' });
  await sock.sendMessage(from, { text: `✅ ${commandName} ${mode}` });
}

async function ownerGuard({ sock, from, sender }) {
  if (!isOwner(sender)) {
    await sock.sendMessage(from, { text: '❌ Apenas o dono pode usar este comando.' });
    return false;
  }
  return true;
}

module.exports = { groupAdminPlaceholder, toggleGroupFeature, ownerGuard };
