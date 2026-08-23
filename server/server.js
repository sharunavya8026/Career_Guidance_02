const app = require('./app');
const open = require('open');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, async () => {
  const baseUrl = `http://localhost:${PORT}`;
  const apiUrl = `${baseUrl}/api`;
  
  console.clear();
  console.log('\n' + '='.repeat(60));
  console.log('🚀 CAREER ADVISOR SERVER STARTED');
  console.log('='.repeat(60));
  console.log('\n✅ Server running successfully!\n');
  console.log(`📡 Base URL:     ${baseUrl}`);
  console.log(`🔌 API Endpoint: ${apiUrl}\n`);
  console.log('='.repeat(60));
  console.log('\n💡 Tip: Open http://localhost:5000/api in your browser');
  console.log('\n' + '='.repeat(60) + '\n');
  
  // Auto-open API endpoint in browser
  try {
    await open(apiUrl);
    console.log('🌐 Browser opened automatically!\n');
  } catch (err) {
    console.log('⚠️  Could not auto-open browser. Please open manually.\n');
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 Server shutting down...');
  server.close();
});
