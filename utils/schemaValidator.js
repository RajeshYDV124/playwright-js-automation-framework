/**
 * Lightweight JSON schema/contract validator for REST API responses.
 * Validates required keys and expected JavaScript types without external dependencies.
 *
 * @param {object} payload - Actual JSON object returned by API
 * @param {Record<string, string>} schema - Map of field name to expected type ('string', 'number', 'boolean', 'array', 'object')
 */
function validateSchema(payload, schema) {
  const errors = [];

  for (const [field, expectedType] of Object.entries(schema)) {
    if (!(field in payload)) {
      errors.push(`Missing required field: "${field}"`);
      continue;
    }

    const value = payload[field];
    const actualType = Array.isArray(value) ? 'array' : typeof value;

    if (actualType !== expectedType) {
      errors.push(
        `Field "${field}" expected type "${expectedType}" but received "${actualType}"`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

module.exports = { validateSchema };
