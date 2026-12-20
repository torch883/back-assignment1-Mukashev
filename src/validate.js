const GROUPS = ['family', 'friends', 'work'];

const fields = {
  name: {
    required: true,
    check: (v) => typeof v === 'string' && v.trim() !== '',
    error: 'name must be a non-empty string',
  },
  email: {
    required: true,
    check: (v) => typeof v === 'string' && v.includes('@'),
    error: 'email must be a string containing "@"',
  },
  phone: {
    required: false,
    check: (v) => typeof v === 'string',
    error: 'phone must be a string',
  },
  group: {
    required: false,
    check: (v) => GROUPS.includes(v),
    error: `group must be one of: ${GROUPS.join(', ')}`,
  },
};

function validate(body, isPatch = false) {
  const errors = [];
  for (const [name, rule] of Object.entries(fields)) {
    if (body[name] === undefined) {
      if (rule.required && !isPatch) errors.push(`${name} is required`);
    } else if (!rule.check(body[name])) {
      errors.push(rule.error);
    }
  }
  return errors;
}

function pickFields(body) {
  const result = {};
  for (const name of Object.keys(fields)) {
    if (body[name] !== undefined) result[name] = body[name];
  }
  return result;
}

module.exports = { validate, pickFields };
