const { downloadInstagram } = require('../utils/downloader');

module.exports = {
  name: 'ig',
  description: 'Baixa mídia do Instagram.',
  async execute({ sock, from, args }) {
    const url = args[0];
    if (!url) return sock.sendMessage(from, { text: 'Uso: -ig link' });

    try {
      const directUrl = await downloadInstagram(url);
      await sock.sendMessage(from, { text: `Download Instagram: ${directUrl}` });
    } catch (error) {
      await sock.sendMessage(from, { text: `Erro: ${error.message}` });
    }
  }
};
