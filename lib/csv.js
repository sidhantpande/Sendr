import csv from 'csv-parser';
import { Readable } from 'stream';

export const parseCSVBuffer = (buffer) => {
    return new Promise((resolve, reject) => {
        const contacts = [];
        const seen = new Set();

        const stream = Readable.from(buffer.toString());
        
        stream
            .pipe(csv())
            .on('data', (row) => {
                const email = row.email?.trim().toLowerCase();
                if (email && email.includes('@') && !seen.has(email)) {
                    seen.add(email);
                    contacts.push({ ...row, email }); // normalize email to lowercase
                }
            })
            .on('end', () => resolve(contacts))
            .on('error', (err) => reject(err));
    });
};
