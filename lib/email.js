import nodemailer from 'nodemailer';
import { logSuccess, logError } from './logger';

export const getTransporters = () => {
    const transporters = [];
    for (let i = 1; i <= 4; i++) {
        const user = process.env[`GMAIL_USER_${i}`];
        const pass = process.env[`GMAIL_APP_PASSWORD_${i}`];
        if (user && pass) {
            transporters.push({
                email: user,
                transporter: nodemailer.createTransport({
                    service: 'gmail',
                    auth: { user, pass }
                })
            });
        }
    }
    
    // Legacy fallback just in case
    if (transporters.length === 0 && process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
        transporters.push({
            email: process.env.GMAIL_USER,
            transporter: nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.GMAIL_USER,
                    pass: process.env.GMAIL_APP_PASSWORD,
                },
            })
        });
    }
    
    return transporters;
};

export const getPersonalizedTemplate = (templateContent, data) => {
    let template = templateContent;
    for (const [key, value] of Object.entries(data)) {
        const placeholder = new RegExp(`{{${key}}}`, 'g');
        template = template.replace(placeholder, value);
    }
    return template;
};

/**
 * Injects tracking pixel and wraps links for click tracking.
 */
export const injectTracking = (html, recipientId) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    
    // 1. Inject Open Tracking Pixel
    const trackingPixel = `<img src="${baseUrl}/api/track/open/${recipientId}" width="1" height="1" style="display:none" />`;
    let trackedHtml = html + trackingPixel;

    // 2. Wrap Links for Click Tracking
    // Simple regex for href="http..."
    trackedHtml = trackedHtml.replace(/href="([^"]+)"/g, (match, url) => {
        if (url.startsWith('http') && !url.includes('/api/track/')) {
            const wrappedUrl = `${baseUrl}/api/track/click/${recipientId}?url=${encodeURIComponent(url)}`;
            return `href="${wrappedUrl}"`;
        }
        return match;
    });

    // 3. Unsubscribe Link
    const unsubscribeUrl = `${baseUrl}/api/track/unsubscribe/${recipientId}`;
    const unsubscribeHtml = `<div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #999; text-align: center;">
        No longer want to receive these emails? <a href="${unsubscribeUrl}" style="color: #666; text-decoration: underline;">Unsubscribe</a>.
    </div>`;
    
    trackedHtml = trackedHtml + unsubscribeHtml;

    return trackedHtml;
};

export const sendEmail = async (transporter, contact, subject, templateContent, recipientId = null, attachments = [], fromEmail = null) => {
    try {
        let htmlContent = getPersonalizedTemplate(templateContent, contact);
        let personalizedSubject = getPersonalizedTemplate(subject, contact);
        
        if (recipientId) {
            htmlContent = injectTracking(htmlContent, recipientId);
        }
        
        const senderEmail = fromEmail || process.env.GMAIL_USER;
        const mailOptions = {
            from: `"AtfroPigeon" <${senderEmail}>`,
            to: contact.email,
            subject: personalizedSubject,
            html: htmlContent,
            attachments: attachments.map(att => ({
                filename: att.filename,
                path: att.path
            }))
        };

        const info = await transporter.sendMail(mailOptions);
        logSuccess(`Email sent to ${contact.email} (ID: ${info.messageId})`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        logError(`Failed to send email to ${contact.email}: ${error.message}`);
        return { success: false, error: error.message };
    }
};
