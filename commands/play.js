const { searchYouTube } = require('../utils/downloader');

module.exports = {
  name: 'play',
  description: 'Busca música no YouTube.',
  async execute({ sock, from, args }) {
    const q = args.join(' ');
    if (!q) return sock.sendMessage(from, { text: 'Uso: -play nome da música' });
    const video = await searchYouTube(q);
    if (!video) return sock.sendMessage(from, { text: 'Nenhum resultado encontrado.' });

    await sock.sendMessage(from, {
      text: `🎵 *${video.title}*\nCanal: ${video.author.name}\nDuração: ${video.timestamp}\nLink: ${video.url}`
    });
  }
};
