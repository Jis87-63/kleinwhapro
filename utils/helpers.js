const config = require('../config');

function normalizeJid(raw = '') {
  return raw.replace(/[^0-9]/g, '');
}

function isOwner(jid = '') {
  const number = normalizeJid(jid.split('@')[0]);
  return number === config.ownerNumber;
}

function formatRuntime(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${d}d ${h}h ${m}m ${s}s`;
}

module.exports = {
  normalizeJid,
  isOwner,
  formatRuntime
};
