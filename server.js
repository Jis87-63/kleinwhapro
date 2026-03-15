const express = require('express');
const config = require('./config');

function createServer(bot) {
  const app = express();
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({
      message: `${config.botName} online`,
      ...bot.getStatus()
    });
  });

  app.get('/status', (req, res) => {
    res.json(bot.getStatus());
  });

  app.get('/qr', (req, res) => {
    if (!bot.lastQrImage) {
      res.status(404).send('<h2>QR indisponível no momento.</h2><p>Se sessão já existe, o QR não será exibido novamente.</p>');
      return;
    }

    res.send(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>QR ${config.botName}</title></head>
  <body style="font-family:sans-serif;text-align:center;padding:40px;">
    <h1>Conectar WhatsApp - ${config.botName}</h1>
    <p>Escaneie o QR code abaixo no WhatsApp.</p>
    <img src="${bot.lastQrImage}" alt="QR Code" />
  </body>
</html>`);
  });

  app.get('/connect', async (req, res) => {
    const number = req.query.number;
    if (!number) {
      res.send(`<!doctype html>
<html>
  <body style="font-family:sans-serif;padding:20px;">
    <h2>Gerar Pairing Code</h2>
    <form method="get" action="/connect">
      <input type="text" name="number" placeholder="2588..." required />
      <button type="submit">Gerar código</button>
    </form>
  </body>
</html>`);
      return;
    }

    try {
      const code = await bot.generatePairingCode(number);
      res.send(`<h2>Pairing Code</h2><p style="font-size:24px"><b>${code}</b></p><p>Insira no WhatsApp em Aparelhos conectados → Conectar com número.</p>`);
    } catch (error) {
      res.status(500).send(`Erro ao gerar pairing code: ${error.message}`);
    }
  });

  return app;
}

module.exports = { createServer };
