const config = require('../config');

module.exports = {
  name: 'info',
  description: 'Informações do bot.',
  async execute({ sock, from }) {
    await sock.sendMessage(from, {
      text: `Nome: ${config.botName}\nPrefixo: ${config.prefix}\nOwner: +${config.ownerNumber}`
    });
  }
};
