import { test } from '../../_fixtures/fixtures';
import { BODY_PRODUCT } from '../../../src/api/constants/bodyProduct';
import { CREATED_CODE, SUCCESS_CODE } from '../../../src/api/constants/responceCodes';

/*
Preconditions:
1. Send POST request to '/products' endpoint with body
2. Assert that the Success Response code is received
3. Parse the 'id' from the Response body

Test:
1. Send DELETE request to '/products/{id}' endpoint
2. Assert that the Success Response code is received
*/
let productId;

test.beforeEach(async ({ productsApi }) => {
  const response = await productsApi.createNewProducts(BODY_PRODUCT);

  await productsApi.assertSuccessResponseCode(response, CREATED_CODE);

  productId = await productsApi.parseIdFromBody(response);
});

test('Delete product', async ({ productsApi }) => {
  const response = await productsApi.deleteProduct(productId);

  await productsApi.assertSuccessResponseCode(response, SUCCESS_CODE);
});
