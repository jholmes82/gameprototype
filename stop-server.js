#!/usr/bin/env node

/**
 * Stop Server Script
 * Run this to cleanly stop the React development server
 * Usage: node stop-server.js
 */

const { exec } = require('child_process');
const os = require('os');

console.log('🛑 Stopping development server on port 3000...');

const command = os.platform() === 'win32'
  ? 'npx kill-port 3000'
  : 'lsof -ti:3000 | xargs kill -9';

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error('❌ Error stopping server:', error.message);
    console.log('\n💡 Tip: You can also press Ctrl+C in the terminal where npm start is running');
    process.exit(1);
  }

  console.log('✅ Server stopped successfully!');
  console.log('Run "npm start" to restart the development server.');
  process.exit(0);
});
