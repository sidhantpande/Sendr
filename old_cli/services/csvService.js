const fs = require('fs');
const csv = require('csv-parser');
const logger = require('../utils/logger');

/**
 * Parses a CSV file and returns an array of contacts.
 * @param {string} filePath - Path to the CSV file.
 * @returns {Promise<Array>} - Array of contact objects.
 */
const parseContacts = (filePath) => {
    return new Promise((resolve, reject) => {
        const contacts = [];
        
        if (!fs.existsSync(filePath)) {
            return reject(new Error(`CSV file not found: ${filePath}`));
        }

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                // Basic validation
                if (row.email && row.email.includes('@')) {
                    contacts.push(row);
                } else {
                    logger.error(`Skipping invalid entry: ${JSON.stringify(row)}`);
                }
            })
            .on('end', () => {
                logger.info(`Successfully parsed ${contacts.length} valid contacts from CSV.`);
                resolve(contacts);
            })
            .on('error', (err) => {
                reject(err);
            });
    });
};

module.exports = { parseContacts };
