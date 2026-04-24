const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

/**
 * Creates a Nodemailer transporter.
 * @returns {Object}
 */
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });
};

/**
 * Loads and personalizes the HTML template.
 * @param {string} templatePath - Path to the HTML template.
 * @param {Object} data - Key-value pairs for replacement.
 * @returns {string} - Personalized HTML content.
 */
const getPersonalizedTemplate = (templatePath, data) => {
    let template = fs.readFileSync(templatePath, 'utf8');
    
    for (const [key, value] of Object.entries(data)) {
        const placeholder = new RegExp(`{{${key}}}`, 'g');
        template = template.replace(placeholder, value);
    }
    
    return template;
};

/**
 * Sends a personalized email.
 * @param {Object} transporter - Nodemailer transporter.
 * @param {Object} contact - Recipient details.
 * @param {string} subject - Email subject.
 * @param {string} templatePath - Path to the HTML template.
 */
const sendEmail = async (transporter, contact, subject, templatePath) => {
    try {
        const htmlContent = getPersonalizedTemplate(templatePath, contact);
        
        const mailOptions = {
            from: `"Atfro Bulk Sender" <${process.env.GMAIL_USER}>`,
            to: contact.email,
            subject: subject,
            html: htmlContent,
        };

        const info = await transporter.sendMail(mailOptions);
        logger.success(`Email sent to ${contact.email} (ID: ${info.messageId})`);
        return true;
    } catch (error) {
        logger.error(`Failed to send email to ${contact.email}: ${error.message}`);
        return false;
    }
};

module.exports = { createTransporter, sendEmail };
