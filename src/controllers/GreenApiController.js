/**
 * Green API Controller
 * Orchestrates calls between services and business logic
 */

const GreenApiService = require('../services/GreenApiService');
const MessageService = require('../services/MessageService');

class GreenApiController {
  constructor(config) {
    this.greenApiService = new GreenApiService(config);
    this.messageService = new MessageService(config);
  }

  async getAccountStatus() {
    return await this.greenApiService.getAccountStatus();
  }

  async getAccountInfo() {
    return await this.greenApiService.getAccountInfo();
  }

  async checkPhoneNumber(phoneNumber) {
    return await this.greenApiService.checkWhatsAppId(phoneNumber);
  }

  async sendMessage(chatId, message) {
    return await this.messageService.sendMessage(chatId, message);
  }

  async sendFileByUrl(chatId, urlFile, fileName) {
    return await this.messageService.sendFileByUrl(chatId, urlFile, fileName);
  }

  async sendImage(chatId, urlFile, caption) {
    return await this.messageService.sendImage(chatId, urlFile, caption);
  }

  async getLastIncomingMessages() {
    return await this.messageService.getLastIncomingMessages();
  }

  async getLastOutgoingMessages() {
    return await this.messageService.getLastOutgoingMessages();
  }

  async getSettings() {
    return await this.greenApiService.getSettings();
  }

  async logout() {
    return await this.greenApiService.logout();
  }
}

module.exports = GreenApiController;
