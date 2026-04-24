const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, '../logs/logs.txt');

/**
 * Logs a message to the console and a file.
 * @param {string} message - The message to log.
 * @param {string} type - The type of log (SUCCESS, ERROR, INFO).
 */
const log = (message, type = 'INFO') => {
    const timestamp = new Date().toISOString();
    const formattedMessage = `[${timestamp}] [${type}] ${message}`;
    
    // Log to console
    console.log(formattedMessage);
    
    // Log to file
    try {
        fs.appendFileSync(logFilePath, formattedMessage + '\n', 'utf8');
    } catch (err) {
        console.error('Failed to write to log file:', err.message);
    }
};

module.exports = {
    success: (msg) => log(msg, 'SUCCESS'),
    error: (msg) => log(msg, 'ERROR'),
    info: (msg) => log(msg, 'INFO')
};
