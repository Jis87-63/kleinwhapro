module.exports = {
  name: 'ping',
  description: 'Retorna ping do bot.',
  async execute({ sock, from }) {
    const start = Date.now();
    await sock.sendMessage(from, { text: 'Pong!' });
    const ms = Date.now() - start;
    await sock.sendMessage(from, { text: `Latência: ${ms}ms` });
  }
};
