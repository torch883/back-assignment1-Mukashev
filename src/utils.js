function sendJson(res, status, body, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...headers,
  });
  res.end(JSON.stringify(body));
}

function sendError(res, status, message, details, headers) {
  sendJson(res, status, { error: { status, message, details } }, headers);
}

async function parseBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString());
    const isObject = typeof body === 'object' && body !== null && !Array.isArray(body);
    return isObject ? body : null;
  } catch {
    return null;
  }
}

module.exports = { sendJson, sendError, parseBody };
