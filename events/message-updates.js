const { appendLog } = require('../database/store');

async function onMessagesUpdate(ctx, updates) {
  for (const update of updates) {
    if (update.update?.message) {
      await appendLog('message-edited', update);
    }
  }
}

async function onMessagesDelete(ctx, payload) {
  await appendLog('message-deleted', payload);
}

module.exports = { onMessagesUpdate, onMessagesDelete };
