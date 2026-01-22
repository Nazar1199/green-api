/**
 * Express Server
 * Entry point for the application
 */

require('dotenv').config();

const App = require('./src/app');

const PORT = process.env.PORT || 3000;
const ID_INSTANCE = process.env.GREEN_API_ID_INSTANCE || 'YOUR_ID_INSTANCE';
const TOKEN = process.env.GREEN_API_TOKEN || 'YOUR_TOKEN';

// Initialize application
const app = new App(ID_INSTANCE, TOKEN);

// Start server
const server = app.getExpressApp();
server.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
  console.log(`📱 Green API configured with ID Instance: ${ID_INSTANCE}`);
});
