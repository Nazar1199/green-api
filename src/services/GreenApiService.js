/**
 * Green API Service
 * Handles communication with Green API endpoints
 * Single Responsibility: API communication
 */

const HttpClient = require('../core/http/HttpClient');

class GreenApiService {
  constructor(config) {
    this.config = config;
    this.httpClient = new HttpClient({
      headers: config.getHeaders(),
    });
  }

  async getAccountStatus() {
    const url = this.config.getAuthUrl('getStateInstance');
    return await this.httpClient.get(url);
  }

  async getAccountInfo() {
    const url = this.config.getAuthUrl('getMe');
    return await this.httpClient.get(url);
  }

  async checkWhatsAppId(phoneNumber) {
    const url = this.config.getAuthUrl('checkWhatsAppId');
    return await this.httpClient.post(url, {
      phoneNumber: phoneNumber,
    });
  }

  async logout() {
    const url = this.config.getAuthUrl('logout');
    return await this.httpClient.get(url);
  }

  async setSettings(settings) {
    const url = this.config.getAuthUrl('setSettings');
    return await this.httpClient.post(url, settings);
  }

  async getSettings() {
    const url = this.config.getAuthUrl('getSettings');
    return await this.httpClient.get(url);
  }
}

module.exports = GreenApiService;
