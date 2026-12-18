import { test as base } from './fixturesGeneric';
import { ProductsAPI } from '../../src/api/endpoints/ProductsAPI';
import {
  generateNewProductData,
  generateUpdatedProductData,
} from '../../src/common/testData/generateNewProductData';

export const test = base.extend<{
  productsAPI: ProductsAPI;
  newProductData: ReturnType<typeof generateNewProductData>;
  updateProductData: ReturnType<typeof generateUpdatedProductData>;
}>({
  productsAPI: async ({ request }, use) => {
    const client = new ProductsAPI(request);

    await use(client);
  },
  newProductData: async ({ logger }, use) => {
    const productData = generateNewProductData(logger);

    await use(productData);
  },
  updateProductData: async ({ logger }, use) => {
    const productData = generateUpdatedProductData(logger);

    await use(productData);
  },
});
