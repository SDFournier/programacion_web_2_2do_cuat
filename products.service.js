function createHttpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function validateProductInput(input) {
  const productInput = input ?? {};
  const nameIsValid = typeof productInput.name === 'string' && productInput.name.trim().length > 0;
  const priceIsValid = typeof productInput.price === 'number' && Number.isFinite(productInput.price) && productInput.price > 0;

  if (!nameIsValid || !priceIsValid) {
    throw createHttpError(400, 'name debe ser texto y price debe ser un número mayor que 0');
  }
}

module.exports = { createHttpError, validateProductInput };
