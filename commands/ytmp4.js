module.exports = {
  name: 'ytmp4',
  description: 'Baixa vídeo do YouTube (retorna link).',
  async execute({ sock, from, args }) {
    const url = args[0];
    if (!url) return sock.sendMessage(from, { text: 'Uso: -ytmp4 link' });
    await sock.sendMessage(from, { text: `Use stream utilitário para baixar vídeo: ${url}` });
  }
};
