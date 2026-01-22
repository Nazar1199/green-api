/**
 * Green API Configuration
 * Manages idInstance and token for API authentication
 */

class GreenApiConfig {
  constructor(idInstance, token) {
    this.idInstance = idInstance;
    this.token = token;
    this.baseURL = 'https://api.green-api.com';
  }

  getHeaders() {
    return {
      'Content-Type': 'application/json',
    };
  }

  getAuthUrl(endpoint) {
    return `${this.baseURL}/waInstance${this.idInstance}/${endpoint}/${this.token}`;
  }

  static fromEnv() {
    return new GreenApiConfig(
      process.env.GREEN_API_ID_INSTANCE,
      process.env.GREEN_API_TOKEN
    );
  }
}

module.exports = GreenApiConfig;
