const ytdl = require('ytdl-core');
const ytSearch = require('yt-search');
const axios = require('axios');

async function searchYouTube(query) {
  const result = await ytSearch(query);
  return result.videos[0] || null;
}

function getYouTubeAudio(url) {
  return ytdl(url, { filter: 'audioonly', quality: 'highestaudio' });
}

function getYouTubeVideo(url) {
  return ytdl(url, { quality: 'highestvideo' });
}

async function downloadTikTok(url) {
  const { data } = await axios.get('https://www.tikwm.com/api/', { params: { url } });
  if (!data?.data?.play) {
    throw new Error('Não foi possível baixar o TikTok.');
  }
  return data.data.play;
}

async function downloadInstagram() {
  throw new Error('Download Instagram exige ajuste de scraper dedicado para o link alvo.');
}

module.exports = {
  searchYouTube,
  getYouTubeAudio,
  getYouTubeVideo,
  downloadTikTok,
  downloadInstagram
};
