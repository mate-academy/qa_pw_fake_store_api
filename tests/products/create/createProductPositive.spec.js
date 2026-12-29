import { test } from '../../_fixtures/fixtures';
import { BODY_PRODUCT } from '../../../src/api/constants/bodyProduct';
import { CREATED_CODE } from '../../../src/api/constants/responceCodes';

/*
Test:
1. Send POST request to '/products' endpoint with body containing:
{
"title": "string",
"price": 0.1,
"description": "string",
"category": "string",
"image": "http://example.com"
}
2. Assert that the Success Response code is received
3. Assert that the  Response Body contains value 'id'
*/

test('Create product', async ({ productsApi }) => {
  const response = await productsApi.createNewProducts(BODY_PRODUCT);

  await productsApi.assertSuccessResponseCode(response, CREATED_CODE);
  await productsApi.assertBodyHasId(response);
});
