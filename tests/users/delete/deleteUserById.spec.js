import { CREATED_CODE, SUCCESS_CODE } from '../../../src/api/constants/responceCodes';
import { test } from '../../_fixtures/fixtures';

let userId;

test.beforeEach(async ({ newUserData, usersApi }) => {
  const response = await usersApi.createNewUser(newUserData);

  await usersApi.assertSuccessResponseCode(response, CREATED_CODE);

  userId = await usersApi.parseIdFromBody(response);
});

test('Delete user by Id', async ({ usersApi }) => {
  const response = await usersApi.deleteUser(userId);

  await usersApi.assertSuccessResponseCode(response, SUCCESS_CODE);
});
