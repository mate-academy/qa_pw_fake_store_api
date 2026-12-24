import { expect } from '../../../tests/_fixtures/fixtures';
import { BaseAPI } from '../BaseAPI';

export class ProductsAPI extends BaseAPI {
  constructor(request) {
    super(request);
    this._endpoint = '/products';
    this._headers = { 'content-type': 'application/json' };
  }

  async createProduct(body) {
    return await this.step('Create new Product', async () => {
      return await this.request.post(this._endpoint, {
        data: body,
        headers: this._headers,
      });
    });
  }

  async updateProduct(productId, body) {
    return await this.step('Update Product', async () => {
      return await this.request.put(`${this._endpoint}/${productId}`, {
        data: body,
        headers: this._headers,
      });
    });
  }

  async getProduct(productId) {
    return await this.step('Read Product data', async () => {
      return await this.request.get(`${this._endpoint}/${productId}`, {
        headers: this._headers,
      });
    });
  }

  async deleteProduct(productId) {
    return this.step('Delete Product', async () => {
      return await this.request.delete(`${this._endpoint}/${productId}`, {
        headers: this._headers,
      });
    });
  }

  async getAllProducts() {
    return await this.step('Get all Products', async () => {
      return await this.request.get(this._endpoint, {
        headers: this._headers,
      });
    });
  }

  async assertTitle(response, title) {
    await this.step('Assert Product has correct title', async () => {
      const body = await this.parseBody(response);

      expect(body.title === title).toBe(true);
    });
  }

  async assertPrice(response, price) {
    await this.step('Assert Product has correct title', async () => {
      const body = await this.parseBody(response);

      expect(body.price).toBe(price);
    });
  }

  async assertDescription(response, description) {
    await this.step('Assert Product has correct description', async () => {
      const body = await this.parseBody(response);

      expect(body.description === description).toBe(true);
    });
  }

  async assertCategory(response, category) {
    await this.step('Assert Product has correct description', async () => {
      const body = await this.parseBody(response);

      expect(body.category === category).toBe(true);
    });
  }

  async assertImageIsValidURL(response, imageUrl) {
    await this.step('Assert Product image is a valid URL', async () => {
      const body = await this.parseBody(response);
      expect(body.image).toBe(imageUrl);
      expect(body.image).toMatch(/^https?:\/\/\S+$/);
    });
  }
}
