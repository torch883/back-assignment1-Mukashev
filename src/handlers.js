const crypto = require('crypto');
const { STUDENT, RESOURCE, FILTER } = require('./config');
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

async function getAll(req, res, { url }) {
  let records = await readAll();
  const value = url.searchParams.get(FILTER);
  if (value !== null) {
    records = records.filter((r) => r[FILTER]?.toLowerCase() === value.toLowerCase());
  }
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

// shared by PUT (isPatch = false) and PATCH (isPatch = true)
async function change(req, res, id, isPatch) {
  const body = await parseBody(req);
  const records = await readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) return sendError(res, 404, 'Record not found');
  if (body === null) return sendError(res, 400, 'Body must be a valid JSON object');
  const errors = validate(body, isPatch);
  if (errors.length > 0) return sendError(res, 400, 'Validation failed', errors);

  const old = records[index];
  const base = isPatch ? old : { id: old.id, createdAt: old.createdAt };
  records[index] = { ...base, ...pickFields(body), updatedAt: new Date().toISOString() };
  await writeAll(records);
  sendJson(res, 200, { data: records[index] });
}

async function replace(req, res, { id }) {
  await change(req, res, id, false);
}

async function update(req, res, { id }) {
  await change(req, res, id, true);
}

async function remove(req, res, { id }) {
  const records = await readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) return sendError(res, 404, 'Record not found');
  records.splice(index, 1);
  await writeAll(records);
  res.writeHead(204);
  res.end();
}

module.exports = { getInfo, getAll, getOne, create, replace, update, remove };
