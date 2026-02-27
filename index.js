const mineflayer = require('mineflayer');
const express = require('express');

// --- 1. WEB SERVER FOR RENDER ---
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('ANILA Bot is running and healthy!');
});

app.listen(port, () => {
  console.log(`Web server listening on port ${port}`);
});

// --- 2. BOT CONFIGURATION ---
const botOptions = {
  host: 'groupstudysmp69.mcsh.io', // Your server IP
  port: 25565,                   // Your server port
  username: 'ANILA',
  version: false,                // Auto-detect version for 1.21
  checkTimeoutInterval: 90000,   // Wait 90s for slow connections
  hideErrors: false
};

let bot;

function createBot() {
  console.log('--- Connecting ANILA to Minecraft ---');
  bot = mineflayer.createBot(botOptions);

  // Auto-Login for Offline/Cracked servers
  bot.on('spawn', () => {
    console.log('ANILA has spawned in the world!');
    setTimeout(() => {
      bot.chat('/login bot112022');
    }, 2000);
  });
  bot.on('spawn', () => {
  // Wait 2 seconds after spawning to make sure the plugin is ready
  setTimeout(() => {
    // Replace 'YourPassword123' with the actual password you want
    bot.chat('/register adityabot7121');
    bot.chat('/login adityabot7121');
    console.log("Bot attempted to register/login.");
  }, 2000); 
});

  // Handle errors without crashing the whole script
  bot.on('error', (err) => {
    console.error('Connection Error:', err.message);
  });

  // Reconnect loop if kicked or timed out
  bot.on('end', (reason) => {
    console.log(`Disconnected: ${reason}. Restarting in 10 seconds...`);
    setTimeout(createBot, 10000);
  });

  bot.on('kicked', (reason) => {
    console.log('Kicked from server. Reason:', reason);
  });
}

createBot();
