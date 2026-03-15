const config = require('../config');

module.exports = {
  name: 'owner',
  description: 'Mostra contato do dono.',
  async execute({ sock, from }) {
    await sock.sendMessage(from, { text: `Dono: wa.me/${config.ownerNumber}` });
  }
};
