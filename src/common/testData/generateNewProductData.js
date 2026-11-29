export function generateNewProductData(logger = null) {
  const product = {
    title: 'string',
    price: 0.1,
    description: 'string',
    category: 'string',
    image: 'http://example.com',
  };

  if (logger) {
    logger.debug(`Generated new product data: ${JSON.stringify(product)}`);
  }

  return product;
}

export function generateUpdatedProductData(logger = null) {
  const product = {
    title: 'updated string',
    price: 0.2,
    description: 'updated string',
    category: 'updated string',
    image: 'http://updated-example.com',
  };

  if (logger) {
    logger.debug(`Generated updated product data: ${JSON.stringify(product)}`);
  }

  return product;
}