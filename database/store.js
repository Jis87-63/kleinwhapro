const { ref, set, get, update, push } = require('firebase/database');
const { db } = require('../firebase');

const basePaths = {
  users: 'users',
  groups: 'groups',
  settings: 'settings',
  sessions: 'sessions',
  logs: 'logs'
};

async function saveSession(sessionData) {
  await set(ref(db, basePaths.sessions), sessionData);
}

async function saveUser(userId, payload) {
  await update(ref(db, `${basePaths.users}/${userId}`), payload);
}

async function saveGroup(groupId, payload) {
  await update(ref(db, `${basePaths.groups}/${groupId}`), payload);
}

async function getGroup(groupId) {
  const snap = await get(ref(db, `${basePaths.groups}/${groupId}`));
  return snap.exists() ? snap.val() : null;
}

async function getSetting(key, defaultValue = null) {
  const snap = await get(ref(db, `${basePaths.settings}/${key}`));
  return snap.exists() ? snap.val() : defaultValue;
}

async function setSetting(key, value) {
  await set(ref(db, `${basePaths.settings}/${key}`), value);
}

async function appendLog(type, payload) {
  const logRef = push(ref(db, basePaths.logs));
  await set(logRef, {
    type,
    payload,
    ts: Date.now()
  });
}

module.exports = {
  basePaths,
  saveSession,
  saveUser,
  saveGroup,
  getGroup,
  getSetting,
  setSetting,
  appendLog
};
