const config = require('./config');
const { createServer } = require('./server');
const { WhatsAppBot } = require('./bot/whatsapp');

async function bootstrap() {
  const bot = new WhatsAppBot();
  await bot.start();

  const app = createServer(bot);
  app.listen(config.port, () => {
    console.log(`${config.botName} rodando na porta ${config.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Falha ao iniciar o bot:', error);
  process.exit(1);
});
