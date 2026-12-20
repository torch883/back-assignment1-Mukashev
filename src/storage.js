const fs = require('fs/promises');
const path = require('path');
const { RESOURCE } = require('./config');

const FILE = path.join(__dirname, '..', 'data', `${RESOURCE}.json`);

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function writeAll(records) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(records, null, 2));
}

module.exports = { readAll, writeAll };
