import { expect } from '../../tests/_fixtures/fixtures';
import { testStep } from '../common/helpers/pw';
import { SUCCESS_CODE, SUCCESS_CREATED_CODE } from './constants/responceCodes';

export class BaseAPI {
  _endpoint;
  _headers;

  constructor(request) {
    this.request = request;
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun);
  }

  parseStatus(response) {
    return response.status();
  }

  async parseBody(response) {
    return await response.json();
  }

  async parseIdFromBody(response) {
    const body = await this.parseBody(response);

    return body.id;
  }

  async assertSuccessResponseCode(response) {
    await this.step(`Assert the code ${SUCCESS_CODE} is returned`, async () => {
      expect(this.parseStatus(response)).toEqual(SUCCESS_CODE);
    });
  }

  async assertCreatedSuccessResponseCode(response) {
    await this.step(
      `Assert the code ${SUCCESS_CREATED_CODE} is returned`,
      async () => {
        expect(this.parseStatus(response)).toEqual(SUCCESS_CREATED_CODE);
      },
    );
  }

  async assertBodyIsNotEmpty(response) {
    await this.step(`Assert response body is not empty`, async () => {
      const body = await this.parseBody(response);
      expect(body).toBeTruthy();
      if (Array.isArray(body)) {
        expect(body.length).toBeGreaterThan(0);
      } else {
        expect(Object.keys(body).length).toBeGreaterThan(0);
      }
    });
  }

  async assertBodyHasId(response) {
    await this.step(`Assert response body has ID`, async () => {
      const body = await this.parseBody(response);

      expect(Number(body.id) > 0).toBe(true);
    });
  }
}
