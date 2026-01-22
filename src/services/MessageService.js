/**
 * Message Service
 * Handles messaging operations (send messages, files, etc.)
 * Single Responsibility: Message operations
 */

const HttpClient = require('../core/http/HttpClient');

class MessageService {
  constructor(config) {
    this.config = config;
    this.httpClient = new HttpClient({
      headers: config.getHeaders(),
    });
  }

  async sendMessage(chatId, message) {
    const url = this.config.getAuthUrl('sendMessage');
    return await this.httpClient.post(url, {
      chatId: chatId,
      message: message,
    });
  }

  async sendFileByUrl(chatId, urlFile, fileName = '') {
    const url = this.config.getAuthUrl('sendFileByUrl');
    return await this.httpClient.post(url, {
      chatId: chatId,
      urlFile: urlFile,
      fileName: fileName,
    });
  }

  async sendImage(chatId, urlFile, caption = '') {
    const url = this.config.getAuthUrl('sendFileByUrl');
    return await this.httpClient.post(url, {
      chatId: chatId,
      urlFile: urlFile,
      caption: caption,
    });
  }

  async sendVideo(chatId, urlFile, caption = '') {
    const url = this.config.getAuthUrl('sendFileByUrl');
    return await this.httpClient.post(url, {
      chatId: chatId,
      urlFile: urlFile,
      caption: caption,
    });
  }

  async getLastIncomingMessages(minutes = 120) {
    const url = this.config.getAuthUrl('lastIncomingMessages');
    return await this.httpClient.get(url);
  }

  async getLastOutgoingMessages(minutes = 120) {
    const url = this.config.getAuthUrl('lastOutgoingMessages');
    return await this.httpClient.get(url);
  }
}

module.exports = MessageService;
