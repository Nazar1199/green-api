/**
 * Main Application Script
 * Connects UI with backend API
 */

class ApiClient {
  constructor() {
    this.idInstance = null;
    this.apiTokenInstance = null;
  }

  setCredentials(idInstance, apiTokenInstance) {
    this.idInstance = idInstance;
    this.apiTokenInstance = apiTokenInstance;
  }

  getBaseUrl() {
    return `https://api.green-api.com/waInstance${this.idInstance}`;
  }

  async request(method, endpoint, data = null) {
    if (!this.idInstance || !this.apiTokenInstance) {
      throw new Error('Заполните параметры подключения (ID Instance и API Token)');
    }

    const url = `${this.getBaseUrl()}/${endpoint}/${this.apiTokenInstance}`;
    const options = {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (data && (method === 'POST' || method === 'PUT')) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  }

  async getSessions() {
    return this.request('GET', 'getSessions');
  }

  async getStateInstance() {
    return this.request('GET', 'getStateInstance');
  }

  async sendMessage(chatId, message) {
    return this.request('POST', 'sendMessage', {
      chatId: chatId,
      message: message,
    });
  }

  async sendFileByUrl(chatId, urlFile, fileName = '') {
    return this.request('POST', 'sendFileByUrl', {
      chatId: chatId,
      urlFile: urlFile,
      fileName: fileName,
    });
  }

  async getSettings() {
    return this.request('GET', 'getSettings');
  }
}

const apiClient = new ApiClient();
const responseOutput = document.getElementById('responseOutput');

function displayResponse(data, isError = false) {
  const formatted = JSON.stringify(data, null, 2);
  responseOutput.textContent = formatted;
  responseOutput.style.color = isError ? '#ff6b6b' : '#00ff00';
}

function getCredentials() {
  const idInstance = document.getElementById('idInstance').value;
  const apiTokenInstance = document.getElementById('apiTokenInstance').value;

  if (!idInstance || !apiTokenInstance) {
    displayResponse({ error: 'Заполните параметры подключения' }, true);
    return false;
  }

  apiClient.setCredentials(idInstance, apiTokenInstance);
  return true;
}

// Event Listeners
document.getElementById('getSessionsBtn').addEventListener('click', async () => {
  if (!getCredentials()) return;
  try {
    displayResponse({ status: 'Загрузка...' });
    const result = await apiClient.getSessions();
    displayResponse(result);
  } catch (error) {
    displayResponse({ error: error.message }, true);
  }
});

document.getElementById('getStateInstanceBtn').addEventListener('click', async () => {
  if (!getCredentials()) return;
  try {
    displayResponse({ status: 'Загрузка...' });
    const result = await apiClient.getStateInstance();
    displayResponse(result);
  } catch (error) {
    displayResponse({ error: error.message }, true);
  }
});

document.getElementById('sendMessageBtn').addEventListener('click', async () => {
  if (!getCredentials()) return;

  const chatId = document.getElementById('chatId1').value;
  const message = document.getElementById('messageText').value;

  if (!chatId || !message) {
    displayResponse({ error: 'Заполните все поля' }, true);
    return;
  }

  try {
    displayResponse({ status: 'Отправка...' });
    const result = await apiClient.sendMessage(chatId, message);
    displayResponse(result);
    document.getElementById('messageText').value = '';
  } catch (error) {
    displayResponse({ error: error.message }, true);
  }
});

document.getElementById('sendFileByUrlBtn').addEventListener('click', async () => {
  if (!getCredentials()) return;

  const chatId = document.getElementById('chatId2').value;
  const fileUrl = document.getElementById('fileUrl').value;

  if (!chatId || !fileUrl) {
    displayResponse({ error: 'Заполните ID чата и URL файла' }, true);
    return;
  }

  try {
    displayResponse({ status: 'Отправка...' });
    const result = await apiClient.sendFileByUrl(chatId, fileUrl);
    displayResponse(result);
    document.getElementById('fileUrl').value = '';
  } catch (error) {
    displayResponse({ error: error.message }, true);
  }
});

document.getElementById('getSettingsBtn').addEventListener('click', async () => {
  if (!getCredentials()) return;
  try {
    displayResponse({ status: 'Загрузка...' });
    const result = await apiClient.getSettings();
    displayResponse(result);
  } catch (error) {
    displayResponse({ error: error.message }, true);
  }
});

// Initial message
displayResponse({
  info: 'Добро пожаловать в Green API Demo!',
  instructions: [
    '1. Введите ID Instance и API Token',
    '2. Нажимайте кнопки для вызова методов',
    '3. Результаты появятся здесь в формате JSON',
  ],
});

