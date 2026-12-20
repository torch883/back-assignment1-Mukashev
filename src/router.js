const { RESOURCE } = require('./config');
const { sendError } = require('./utils');
const handlers = require('./handlers');

async function route(req, res) {
  const url = new URL(`http://localhost${req.url}`);
  const parts = url.pathname.split('/').filter(Boolean);
  const isResource = parts[0] === 'api' && parts[1] === RESOURCE;
  const id = parts[2];

  let methods;
  if (parts.length === 0) {
    methods = { GET: handlers.getInfo };
  } else if (isResource && parts.length === 2) {
    methods = { GET: handlers.getAll, POST: handlers.create };
  } else if (isResource && parts.length === 3) {
    methods = {
      GET: handlers.getOne,
      PUT: handlers.replace,
      PATCH: handlers.update,
      DELETE: handlers.remove,
    };
  } else {
    return sendError(res, 404, 'Route not found');
  }

  const handler = methods[req.method];
  if (!handler) {
    const allow = Object.keys(methods).join(', ');
    return sendError(res, 405, 'Method not allowed', undefined, { Allow: allow });
  }
  await handler(req, res, { url, id });
}

module.exports = route;
