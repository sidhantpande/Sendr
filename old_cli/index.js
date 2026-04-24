require('dotenv').config();
const path = require('path');
const logger = require('./utils/logger');
const sleep = require('./utils/sleep');
const { parseContacts } = require('./services/csvService');
const { createTransporter, sendEmail } = require('./services/emailService');

const runBulkEmailSender = async () => {
    logger.info('Initializing Atfro Bulk Email Sender...');

    try {
        // 1. Configuration Check
        if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
            throw new Error('GMAIL_USER or GMAIL_APP_PASSWORD not set in .env');
        }

        const csvPath = path.resolve(process.env.CSV_PATH || './data/contacts.csv');
        const templatePath = path.resolve(process.env.TEMPLATE_PATH || './templates/email.html');
        const subject = process.env.EMAIL_SUBJECT || 'Hello from Atfro';

        // 2. Parse Contacts
        const contacts = await parseContacts(csvPath);
        if (contacts.length === 0) {
            logger.error('No valid contacts to process. Exiting.');
            return;
        }

        // 3. Setup Transporter
        const transporter = createTransporter();

        // 4. Processing Loop
        logger.info(`Starting process for ${contacts.length} contacts...`);
        let successCount = 0;
        let failCount = 0;

        for (let i = 0; i < contacts.length; i++) {
            const contact = contacts[i];
            
            logger.info(`[${i + 1}/${contacts.length}] Processing: ${contact.email}`);
            
            const sent = await sendEmail(transporter, contact, subject, templatePath);
            
            if (sent) {
                successCount++;
            } else {
                failCount++;
            }

            // Rate Limiting (except after the last email)
            if (i < contacts.length - 1) {
                const delayMin = parseInt(process.env.DELAY_MIN) || 2000;
                const delayMax = parseInt(process.env.DELAY_MAX) || 5000;
                const randomDelay = Math.floor(Math.random() * (delayMax - delayMin + 1)) + delayMin;
                
                logger.info(`Waiting ${randomDelay}ms before next email...`);
                await sleep(randomDelay);
            }
        }

        // 5. Final Summary
        logger.info('--- Execution Summary ---');
        logger.info(`Total Processed: ${contacts.length}`);
        logger.success(`Successfully Sent: ${successCount}`);
        logger.error(`Failed: ${failCount}`);
        logger.info('Check logs/logs.txt for detailed information.');

    } catch (error) {
        logger.error(`CRITICAL ERROR: ${error.message}`);
    }
};

runBulkEmailSender();
