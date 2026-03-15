const { downloadTikTok } = require('../utils/downloader');

module.exports = {
  name: 'tt',
  description: 'Baixa vídeo do TikTok.',
  async execute({ sock, from, args }) {
    const url = args[0];
    if (!url) return sock.sendMessage(from, { text: 'Uso: -tt link' });

    try {
      const downloadUrl = await downloadTikTok(url);
      await sock.sendMessage(from, { text: `Download TikTok: ${downloadUrl}` });
    } catch (error) {
      await sock.sendMessage(from, { text: `Erro: ${error.message}` });
    }
  }
};
