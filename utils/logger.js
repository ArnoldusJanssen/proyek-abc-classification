const fs = require('fs').promises;
const path = require('path');
const LOG_FILE = path.join(__dirname, '..', 'logs', 'inventory.log');

async function logCalculation(entry) {
  const line = `[${new Date().toISOString()}] ${JSON.stringify(entry)}\n`;
  await fs.mkdir(path.dirname(LOG_FILE), { recursive: true });
  await fs.appendFile(LOG_FILE, line, 'utf8');
}

module.exports = { logCalculation };