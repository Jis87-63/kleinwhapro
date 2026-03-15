const { ownerGuard } = require('./_shared');

module.exports = {
  name: 'block',
  async execute({ sock, from, sender }) {
    if (!(await ownerGuard({ sock, from, sender }))) return;
    await sock.sendMessage(from, { text: 'Comando block registrado.' });
  }
};
