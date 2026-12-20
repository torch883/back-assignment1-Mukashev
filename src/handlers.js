const { STUDENT, RESOURCE } = require('./config');
const { sendJson, sendError } = require('./utils');
const { readAll } = require('./storage');

function getInfo(req, res) {
  const base = `/api/${RESOURCE}`;
  const endpoints = [
    'GET /', `GET ${base}`, `GET ${base}/:id`, `POST ${base}`,
    `PUT ${base}/:id`, `PATCH ${base}/:id`, `DELETE ${base}/:id`,
  ];
  sendJson(res, 200, { data: { ...STUDENT, resource: RESOURCE, endpoints } });
}

async function getAll(req, res) {
  const records = await readAll();
  sendJson(res, 200, { count: records.length, data: records });
}

async function getOne(req, res, { id }) {
  const records = await readAll();
  const record = records.find((r) => r.id === id);
  if (!record) return sendError(res, 404, 'Record not found');
  sendJson(res, 200, { data: record });
}

module.exports = { getInfo, getAll, getOne };