import { CREATED_CODE } from '../../../src/api/constants/responceCodes';
import { test } from '../../_fixtures/fixtures';


test('Create user', async ({ newUserData, usersApi }) => {
  const response = await usersApi.createNewUser(newUserData);

  await usersApi.assertSuccessResponseCode(response, CREATED_CODE);
  await usersApi.assertBodyHasId(response);
});
