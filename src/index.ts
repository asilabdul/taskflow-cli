#!/usr/bin/env node
const command = process.argv[2] ?? 'help';
if (command === 'help' || command === '--help') {
  console.log('taskflow <add|list|done>');
  process.exit(0);
}
console.error(`unknown command: ${command}`);
process.exit(1);
