import { test as base } from './fixturesGeneric';
import { ProductsAPI } from '../../src/api/endpoints/ProductsAPI';
import { generateNewProductData } from '../../src/common/testData/generateNewProductData';

type ProductsData = ReturnType<typeof generateNewProductData>;

type ProductAPI = {
  productsApi: ProductsAPI;
  newProductData: ProductsData;
  updateProductData: ProductsData;
};

export const test = base.extend<ProductAPI>({
  productsApi: async ({ request }, use) => {
    const products = new ProductsAPI(request);

    await use(products);
  },

  newProductData: async ({ logger }, use) => {
    const productData = generateNewProductData(logger);

    await use(productData);
  },

  updateProductData: async ({ logger }, use) => {
    const productData = generateNewProductData(logger);

    await use(productData);
  },
});
