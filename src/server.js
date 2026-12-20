const route = require('./router');
const http = require('http');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  const time = new Date().toISOString();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${time}] ${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
  });

  try {
    await route(req, res);
  } catch (error) {
    console.error(error);
    sendError(res, 500, 'Internal server error');
  }
});

server.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));