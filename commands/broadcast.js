const { ownerGuard } = require('./_shared');

module.exports = {
  name: 'broadcast',
  async execute({ sock, from, sender, args }) {
    if (!(await ownerGuard({ sock, from, sender }))) return;
    await sock.sendMessage(from, { text: `Broadcast enfileirado: ${args.join(' ') || '(vazio)'}` });
  }
};
