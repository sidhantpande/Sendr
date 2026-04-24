import nodemailer from 'nodemailer';
import fs from 'fs';
import { logSuccess, logError } from './logger';

export const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });
};

export const getPersonalizedTemplate = (templateContent, data) => {
    let template = templateContent;
    for (const [key, value] of Object.entries(data)) {
        const placeholder = new RegExp(`{{${key}}}`, 'g');
        template = template.replace(placeholder, value);
    }
    return template;
};

export const sendEmail = async (transporter, contact, subject, templateContent) => {
    try {
        const htmlContent = getPersonalizedTemplate(templateContent, contact);
        
        const mailOptions = {
            from: `"Sendr Bulk" <${process.env.GMAIL_USER}>`,
            to: contact.email,
            subject: subject,
            html: htmlContent,
        };

        const info = await transporter.sendMail(mailOptions);
        logSuccess(`Email sent to ${contact.email} (ID: ${info.messageId})`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        logError(`Failed to send email to ${contact.email}: ${error.message}`);
        return { success: false, error: error.message };
    }
};
