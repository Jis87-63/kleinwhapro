# WhaproBot

Bot avançado e modular de automação para WhatsApp com **Node.js + Baileys (Multi Device)**, pronto para deploy no **Render** e versionamento no GitHub.

## Estrutura

```bash
/bot
/commands
/events
/database
/auth
/utils
server.js
index.js
config.js
firebase.js
```

## Funcionalidades principais

- Conexão WhatsApp Multi Device com sessão persistente em `/auth`
- Exibição de QR Code via rota web `/qr`
- Pairing code via `/connect?number=258...`
- Firebase Realtime Database para `users`, `groups`, `settings`, `sessions`, `logs`
- Sistema modular de comandos (carregamento automático da pasta `/commands`)
- Comandos utilitários, administração, proteção e dono
- Eventos automáticos de boas-vindas, saída, edição e remoção de mensagens
- Rotas de monitoramento do servidor e estado da conexão

## Instalação

```bash
npm install
```

## Configuração

Edite o arquivo `config.js` se necessário:

- `prefix`
- `ownerNumber`
- `botName`
- `port`

As credenciais Firebase já estão em `firebase.js` conforme solicitado.

## Execução local

```bash
node index.js
```

Rotas disponíveis:

- `GET /` → status geral do bot
- `GET /status` → status de conexão
- `GET /qr` → QR code para login (quando necessário)
- `GET /connect` → formulário para gerar pairing code

## Fluxo de conexão

1. Servidor sobe (`index.js`)
2. Bot verifica sessão em `/auth`
3. Se não existir sessão, gera QR
4. QR pode ser escaneado pela rota `/qr`
5. Após conectar, sessão é salva e reutilizada

## Deploy no Render

### Build Command

```bash
npm install
```

### Start Command

```bash
node index.js
```

### Dicas Render

- Defina variável `PORT` (Render já injeta automaticamente)
- Use disco persistente se quiser manter sessão em `/auth` entre deploys
- Faça deploy direto do repositório GitHub

## Comandos base

- `-menu`
- `-ping`
- `-info`
- `-owner`
- `-runtime`
- `-speed`

## Observações

- Alguns comandos de download (ex.: Instagram) podem exigir ajustes de scraper conforme mudanças das plataformas.
- O projeto foi estruturado para facilitar expansão por módulos.
