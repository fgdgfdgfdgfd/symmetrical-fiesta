// Установите зависимости:
// npm install node-telegram-bot-api

const TelegramBot = require('node-telegram-bot-api');

// Вставьте сюда токен, который вы получили от BotFather
const token = '8243648446:AAFVzamtCPrl8NGNVDOPL9icuAgUgDt2ykk';

// Создаём бота в режиме polling (опрос сервера Telegram)
const bot = new TelegramBot(token, { polling: true });

// Реакция на команду /start
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Привет! Я твой Telegram-бот 🤖');
});

// Реакция на любое текстовое сообщение
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Игнорируем команду /start, чтобы не дублировать ответ
  if (text !== '/start') {
    bot.sendMessage(chatId, `Вы написали: ${text}`);
  }
});
