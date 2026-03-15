const fs = require('fs');
const path = require('path');
const pino = require('pino');
const qrcode = require('qrcode');
const qrcodeTerminal = require('qrcode-terminal');
const {
  default: makeWASocket,
  DisconnectReason,
  fetchLatestBaileysVersion,
  useMultiFileAuthState,
  makeCacheableSignalKeyStore
} = require('@whiskeysockets/baileys');

const config = require('../config');
const { loadCommands } = require('../commands');
const { saveSession, appendLog } = require('../database/store');
const { onMessageUpsert } = require('../events/message');
const { onGroupParticipantsUpdate } = require('../events/group');
const { onMessagesUpdate, onMessagesDelete } = require('../events/message-updates');

class WhatsAppBot {
  constructor() {
    this.sock = null;
    this.commands = loadCommands();
    this.lastQr = null;
    this.lastQrImage = null;
    this.connectionStatus = 'starting';
    this.startedAt = Date.now();
  }

  async start() {
    const authPath = path.join(process.cwd(), config.authDir);
    fs.mkdirSync(authPath, { recursive: true });

    const { state, saveCreds } = await useMultiFileAuthState(authPath);
    const { version } = await fetchLatestBaileysVersion();

    this.sock = makeWASocket({
      version,
      logger: pino({ level: 'silent' }),
      printQRInTerminal: false,
      auth: {
        creds: state.creds,
        keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'silent' }))
      },
      browser: [config.botName, 'Chrome', '1.0.0']
    });

    this.sock.ev.on('creds.update', async () => {
      await saveCreds();
      await saveSession({ auth_state: true, keys: 'stored_on_disk' });
    });

    this.sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect, qr } = update;

      if (qr) {
        this.lastQr = qr;
        this.lastQrImage = await qrcode.toDataURL(qr);
        this.connectionStatus = 'qr';
        qrcodeTerminal.generate(qr, { small: true });
      }

      if (connection === 'open') {
        this.connectionStatus = 'connected';
        this.lastQr = null;
        await appendLog('connection', { status: 'connected' });
      }

      if (connection === 'close') {
        this.connectionStatus = 'disconnected';
        const shouldReconnect = (lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut);

        await appendLog('connection', {
          status: 'disconnected',
          shouldReconnect,
          reason: lastDisconnect?.error?.message
        });

        if (shouldReconnect) {
          setTimeout(() => this.start(), config.reconnectDelayMs);
        }
      }
    });

    this.sock.ev.on('messages.upsert', (payload) => onMessageUpsert(this, payload));
    this.sock.ev.on('group-participants.update', (payload) => onGroupParticipantsUpdate(this, payload));
    this.sock.ev.on('messages.update', (payload) => onMessagesUpdate(this, payload));
    this.sock.ev.on('messages.delete', (payload) => onMessagesDelete(this, payload));
  }

  async generatePairingCode(number) {
    if (!this.sock) throw new Error('Socket não inicializado.');
    const cleanNumber = number.replace(/[^0-9]/g, '');
    return this.sock.requestPairingCode(cleanNumber);
  }

  getStatus() {
    return {
      botName: config.botName,
      status: this.connectionStatus,
      uptime: process.uptime(),
      commands: this.commands.size,
      startedAt: this.startedAt,
      hasSession: fs.existsSync(path.join(process.cwd(), config.authDir, 'creds.json'))
    };
  }

  async shutdown() {
    this.connectionStatus = 'stopped';
    await appendLog('shutdown', { ts: Date.now() });
    process.exit(0);
  }
}

module.exports = { WhatsAppBot };
