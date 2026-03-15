module.exports = {
  name: 'ytmp3',
  description: 'Baixa áudio do YouTube (retorna link).',
  async execute({ sock, from, args }) {
    const url = args[0];
    if (!url) return sock.sendMessage(from, { text: 'Uso: -ytmp3 link' });
    await sock.sendMessage(from, { text: `Use stream utilitário para baixar áudio: ${url}` });
  }
};
