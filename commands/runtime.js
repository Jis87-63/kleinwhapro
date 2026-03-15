const { formatRuntime } = require('../utils/helpers');

module.exports = {
  name: 'runtime',
  description: 'Exibe tempo online do bot.',
  async execute({ sock, from, ctx }) {
    const uptime = process.uptime();
    await sock.sendMessage(from, { text: `Uptime: ${formatRuntime(uptime)}\nInicializado: ${new Date(ctx.startedAt).toLocaleString()}` });
  }
};
