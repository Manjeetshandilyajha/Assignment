import { EventEmitter } from 'events';

class LogEmitter extends EventEmitter {}

export const logEmitter = new LogEmitter();

// In-memory store for logs
const logs = [];

/**
 * Logs a reasoning step from the AI agent.
 * @param {Object} logEntry
 * @param {string} logEntry.tool
 * @param {any} logEntry.input
 * @param {any} logEntry.output
 * @param {string} logEntry.reasoning
 * @param {number} logEntry.executionTime
 * @param {boolean} logEntry.success
 */
export function addLog(logEntry) {
  const entry = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...logEntry,
  };
  
  logs.push(entry);
  
  // Keep only the last 100 logs in memory to prevent leaks
  if (logs.length > 100) {
    logs.shift();
  }

  logEmitter.emit('newLog', entry);
  return entry;
}

export function getLogs() {
  return logs;
}
