module.exports = {
  name: 'speed',
  description: 'Teste de velocidade de resposta.',
  async execute({ sock, from }) {
    const start = process.hrtime.bigint();
    const end = process.hrtime.bigint();
    const speed = Number(end - start) / 1e6;
    await sock.sendMessage(from, { text: `Speed: ${speed.toFixed(4)}ms` });
  }
};
