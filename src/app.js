/**
 * Application Entry Point
 * Initializes and exports the application
 */

const express = require('express');
const GreenApiConfig = require('./config/greenApi.config');
const GreenApiController = require('./controllers/GreenApiController');

class App {
  constructor(idInstance, token) {
    this.app = express();
    this.config = new GreenApiConfig(idInstance, token);
    this.controller = new GreenApiController(this.config);
    this.setupMiddleware();
    this.setupRoutes();
  }

  setupMiddleware() {
    this.app.use(express.json());
    this.app.use(express.static('public'));
  }

  setupRoutes() {
    // API Routes
    this.app.get('/api/status', this.handleGetStatus.bind(this));
    this.app.get('/api/account', this.handleGetAccount.bind(this));
    this.app.post('/api/message/send', this.handleSendMessage.bind(this));
    this.app.post('/api/file/send', this.handleSendFile.bind(this));
    this.app.get('/api/messages/incoming', this.handleGetIncomingMessages.bind(this));
    this.app.get('/api/settings', this.handleGetSettings.bind(this));
  }

  async handleGetStatus(req, res) {
    try {
      const status = await this.controller.getAccountStatus();
      res.json(status);
    } catch (error) {
      res.status(error.statusCode || 500).json({
        error: error.message,
      });
    }
  }

  async handleGetAccount(req, res) {
    try {
      const info = await this.controller.getAccountInfo();
      res.json(info);
    } catch (error) {
      res.status(error.statusCode || 500).json({
        error: error.message,
      });
    }
  }

  async handleSendMessage(req, res) {
    try {
      const { chatId, message } = req.body;
      const result = await this.controller.sendMessage(chatId, message);
      res.json(result);
    } catch (error) {
      res.status(error.statusCode || 500).json({
        error: error.message,
      });
    }
  }

  async handleSendFile(req, res) {
    try {
      const { chatId, urlFile, fileName } = req.body;
      const result = await this.controller.sendFileByUrl(chatId, urlFile, fileName);
      res.json(result);
    } catch (error) {
      res.status(error.statusCode || 500).json({
        error: error.message,
      });
    }
  }

  async handleGetIncomingMessages(req, res) {
    try {
      const messages = await this.controller.getLastIncomingMessages();
      res.json(messages);
    } catch (error) {
      res.status(error.statusCode || 500).json({
        error: error.message,
      });
    }
  }

  async handleGetSettings(req, res) {
    try {
      const settings = await this.controller.getSettings();
      res.json(settings);
    } catch (error) {
      res.status(error.statusCode || 500).json({
        error: error.message,
      });
    }
  }

  getExpressApp() {
    return this.app;
  }
}

module.exports = App;
