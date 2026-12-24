import { faker } from '@faker-js/faker';

export function generateNewProductData(logger = null) {
  const productTitle = faker.commerce.productName();
  const productDescription = faker.commerce.productDescription();
  const productPrice = parseFloat(faker.commerce.price());
  const productCategory = faker.commerce.productMaterial();
  const productImage = faker.image.url();

  const product = {
    title: productTitle,
    price: productPrice,
    description: productDescription,
    category: productCategory,
    image: productImage,
  };

  if (logger) {
    logger.debug(`Generated new product data: ${JSON.stringify(product)}`);
  }

  return product;
}
