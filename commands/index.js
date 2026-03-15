const fs = require('fs');
const path = require('path');

function loadCommands() {
  const commands = new Map();
  const files = fs.readdirSync(__dirname).filter((f) => f.endsWith('.js') && f !== 'index.js');

  for (const file of files) {
    const cmd = require(path.join(__dirname, file));
    if (!cmd?.name || typeof cmd.execute !== 'function') {
      continue;
    }
    commands.set(cmd.name, cmd);
    for (const alias of cmd.aliases || []) {
      commands.set(alias, cmd);
    }
  }

  return commands;
}

module.exports = { loadCommands };
