const { ownerGuard } = require('./_shared');

module.exports = {
  name: 'unblock',
  async execute({ sock, from, sender }) {
    if (!(await ownerGuard({ sock, from, sender }))) return;
    await sock.sendMessage(from, { text: 'Comando unblock registrado.' });
  }
};
