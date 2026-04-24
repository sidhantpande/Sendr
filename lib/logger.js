import fs from 'fs';
import path from 'path';

const logFilePath = path.join(process.cwd(), 'logs/execution.txt');

// Ensure logs directory exists
if (!fs.existsSync(path.join(process.cwd(), 'logs'))) {
    fs.mkdirSync(path.join(process.cwd(), 'logs'));
}

export const logMessage = (message, type = 'INFO') => {
    const timestamp = new Date().toISOString();
    const formattedMessage = `[${timestamp}] [${type}] ${message}`;
    
    console.log(formattedMessage);
    
    try {
        fs.appendFileSync(logFilePath, formattedMessage + '\n', 'utf8');
    } catch (err) {
        console.error('Failed to write to log file:', err.message);
    }
};

export const logSuccess = (msg) => logMessage(msg, 'SUCCESS');
export const logError = (msg) => logMessage(msg, 'ERROR');
export const logInfo = (msg) => logMessage(msg, 'INFO');

export const getLogs = () => {
    if (!fs.existsSync(logFilePath)) return [];
    return fs.readFileSync(logFilePath, 'utf8').split('\n').filter(Boolean).reverse();
};
