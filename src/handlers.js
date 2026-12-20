const crypto = require('crypto');
const { STUDENT, RESOURCE } = require('./config');
const { sendJson, sendError, parseBody } = require('./utils');
const { readAll, writeAll } = require('./storage');
const { validate, pickFields } = require('./validate');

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

async function create(req, res) {
  const body = await parseBody(req);
  if (body === null) return sendError(res, 400, 'Body must be a valid JSON object');
  const errors = validate(body);
  if (errors.length > 0) return sendError(res, 400, 'Validation failed', errors);

  const now = new Date().toISOString();
  const record = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  const records = await readAll();
  records.push(record);
  await writeAll(records);
  sendJson(res, 201, { data: record }, { Location: `/api/${RESOURCE}/${record.id}` });
}

module.exports = { getInfo, getAll, getOne,create };