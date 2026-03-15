const { ownerGuard } = require('./_shared');

module.exports = {
  name: 'restart',
  async execute({ sock, from, sender }) {
    if (!(await ownerGuard({ sock, from, sender }))) return;
    await sock.sendMessage(from, { text: 'Reiniciando processo...' });
    process.exit(0);
  }
};
