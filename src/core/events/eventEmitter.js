const EventEmitter = require('events');

class EnterpriseEventEmitter extends EventEmitter {}

const eventBus = new EnterpriseEventEmitter();

// Event Listener example for debugging/logging
eventBus.on('system-event', (data) => {
  console.log(`[Event Bus Triggered]:`, data);
});

module.exports = eventBus;