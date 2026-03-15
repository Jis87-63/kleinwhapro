const config = require('../config');

module.exports = {
  name: 'menu',
  aliases: ['help'],
  description: 'Mostra o menu principal.',
  async execute({ sock, from }) {
    const menuText = `*${config.botName}*\n\n` +
      `*Utilidades*\n` +
      `${config.prefix}menu\n${config.prefix}ping\n${config.prefix}info\n${config.prefix}owner\n${config.prefix}runtime\n${config.prefix}speed\n\n` +
      `*Admin Grupo*\n` +
      `${config.prefix}ban ${config.prefix}kick ${config.prefix}add\n${config.prefix}promote ${config.prefix}demote\n${config.prefix}abrir ${config.prefix}fechar\n${config.prefix}limpar ${config.prefix}marcar\n${config.prefix}admins ${config.prefix}membros\n\n` +
      `*Proteção*\n` +
      `${config.prefix}antilink on/off\n${config.prefix}antispam on/off\n${config.prefix}antifake on/off\n${config.prefix}antimidia on/off\n${config.prefix}antiaudio on/off\n${config.prefix}antivideo on/off\n\n` +
      `*Downloads*\n` +
      `${config.prefix}play ${config.prefix}ytmp3 ${config.prefix}ytmp4 ${config.prefix}tt ${config.prefix}ig`;

    await sock.sendMessage(from, { text: menuText });
  }
};
