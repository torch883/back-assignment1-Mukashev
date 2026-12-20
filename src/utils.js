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

module.exports = { sendJson, sendError };