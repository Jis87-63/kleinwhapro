const { ownerGuard } = require('./_shared');

module.exports = {
  name: 'shutdown',
  async execute({ sock, from, sender, ctx }) {
    if (!(await ownerGuard({ sock, from, sender }))) return;
    await sock.sendMessage(from, { text: 'Encerrando processo...' });
    await ctx.shutdown();
  }
};
