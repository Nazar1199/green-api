/**
 * HTTP Client Abstraction
 * Implements Dependency Inversion Principle
 * Provides a clean interface for HTTP requests
 */

const axios = require('axios');
const ApiError = require('../errors/ApiError');

class HttpClient {
  constructor(config = {}) {
    this.client = axios.create({
      timeout: config.timeout || 10000,
      headers: config.headers || {},
    });
  }

  async get(url, config = {}) {
    try {
      const response = await this.client.get(url, config);
      return response.data;
    } catch (error) {
      throw ApiError.fromResponse(error);
    }
  }

  async post(url, data, config = {}) {
    try {
      const response = await this.client.post(url, data, config);
      return response.data;
    } catch (error) {
      throw ApiError.fromResponse(error);
    }
  }

  async put(url, data, config = {}) {
    try {
      const response = await this.client.put(url, data, config);
      return response.data;
    } catch (error) {
      throw ApiError.fromResponse(error);
    }
  }

  async delete(url, config = {}) {
    try {
      const response = await this.client.delete(url, config);
      return response.data;
    } catch (error) {
      throw ApiError.fromResponse(error);
    }
  }
}

module.exports = HttpClient;
