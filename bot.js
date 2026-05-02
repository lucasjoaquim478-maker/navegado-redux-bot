const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
  authStrategy: new LocalAuth({ dataPath: '.wwebjs-auth' }),
  puppeteer: {
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: false,
    args: ['--no-sandbox']
  }
});

console.log('ðŸ¤– Navegado Redux Bot - Iniciando...');

client.on('qr', (qr) => {
  console.log('\nðŸ“± ESCANEIE O QR CODE NO WHATSAPP:');
  console.log('(Use um leitor de QR code ou tire uma foto)');
});

client.on('ready', () => {
  console.log('âœ… BOT PRONTO! Navegado Redux estÃ¡ online!');
});

client.on('message', async (msg) => {
  const body = msg.body.toLowerCase();
  
  console.log(`ðŸ’¬ ${msg.from}: ${msg.body}`);
  
  switch(body) {
    case '!menu':
    case '!ajuda':
      msg.reply(`ðŸ¤– *NAVEGADO REDUX BOT*

*Comandos:*
!menu - Mostra este menu
!google [termo] - Pesquisa no Google
!youtube [termo] - Pesquisa no YouTube
!site - Link do Meu Navegador
!github - GitHub do Lucas
!ping - Ping
!echo [msg] - Responde algo`);
      break;
      
    case '!site':
      msg.reply('ðŸŒ Downloads:\nhttps://github.com/lucasjoaquim478-maker/package.json/releases');
      break;
      
    case '!github':
      msg.reply('ðŸ™ https://github.com/lucasjoaquim478-maker');
      break;
      
    case '!ping':
      msg.reply('ðŸ“ Pong!');
      break;
      
    case '!versao':
      msg.reply('ðŸ“± Navegado Redux Bot v1.0.0');
      break;
      
    default:
      if (body.startsWith('!google ')) {
        const termo = encodeURIComponent(body.replace('!google ', ''));
        msg.reply(`ðŸ” https://www.google.com/search?q=${termo}`);
      } else if (body.startsWith('!youtube ')) {
        const termo = encodeURIComponent(body.replace('!youtube ', ''));
        msg.reply(`â–¶ï¸ https://www.youtube.com/results?search_query=${termo}`);
      } else if (body.startsWith('!echo ')) {
        msg.reply(body.replace('!echo ', ''));
      }
  }
});

client.initialize().catch(err => {
  console.log('âš ï¸ Erro ao iniciar. Tentando sem Chrome dedicado...');
  
  const client2 = new Client({
    authStrategy: new LocalAuth({ dataPath: '.wwebjs-auth' })
  });
  
  client2.on('ready', () => {
    console.log('âœ… BOT PRONTO (modo alternativo)!');
  });
  
  client2.on('message', async (msg) => {
    const body = msg.body.toLowerCase();
    if (body === '!menu' || body === '!ajuda') {
      msg.reply('ðŸ¤– NAVEGADO REDUX BOT\n\n!menu - Ajuda\n!site - Downloads\n!github\n!ping');
    } else if (body === '!site') {
      msg.reply('https://github.com/lucasjoaquim478-maker/package.json/releases');
    } else if (body === '!ping') {
      msg.reply('ðŸ“ Pong!');
    }
  });
  
  client2.initialize();
});