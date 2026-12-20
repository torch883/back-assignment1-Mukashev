const { STUDENT, RESOURCE } = require('./config');
const { sendJson } = require('./utils');

function getInfo(req, res) {
  const base = `/api/${RESOURCE}`;
  const endpoints = [
    'GET /', `GET ${base}`, `GET ${base}/:id`, `POST ${base}`,
    `PUT ${base}/:id`, `PATCH ${base}/:id`, `DELETE ${base}/:id`,
  ];
  sendJson(res, 200, { data: { ...STUDENT, resource: RESOURCE, endpoints } });
}

module.exports = { getInfo };