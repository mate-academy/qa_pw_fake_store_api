import { test } from '../../_fixtures/fixtures';
import { BODY_PRODUCT } from '../../../src/api/constants/bodyProduct';
import { UPDATE_PRODUCT } from '../../../src/api/constants/bodyProduct';
import { CREATED_CODE, SUCCESS_CODE } from '../../../src/api/constants/responceCodes';

/*
Preconditions:
1. Send POST request to '/products' endpoint with body
2. Assert that the Success Response code is received
3. Parse the 'id' from the Response body

Test:
1. Send PUT request to '/products/{id}' with new body
2. Assert that the Success Response code is received
3. Assert the Response Body contains correct Title 
4. Assert the Response Body contains correct Price 
5. Assert the Response Body contains correct Description 
6. Assert the Response Body contains correct Category 
7. Assert the Response Body contains correct Image 
*/
let productId;

test.beforeEach(async ({ productsApi }) => {
  const response = await productsApi.createNewProducts(BODY_PRODUCT);
  
  await productsApi.assertSuccessResponseCode(response, CREATED_CODE);
  
  productId = await productsApi.parseIdFromBody(response);
});

test('Update product with new data', async ({ productsApi }) => {
  const response = await productsApi.updateProducts(productId, UPDATE_PRODUCT);
  await productsApi.assertSuccessResponseCode(response, SUCCESS_CODE);

  await productsApi.assertTitleIsCorrect(response, UPDATE_PRODUCT.title);
  await productsApi.assertPriceIsCorrect(response, UPDATE_PRODUCT.price);
  await productsApi.assertDescriptionIsCorrect(response, 
    UPDATE_PRODUCT.description);
  await productsApi.assertCategoryIsCorrect(response, UPDATE_PRODUCT.category);
  await productsApi.assertImageIsCorrect(response, UPDATE_PRODUCT.image);
});
