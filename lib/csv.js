import csv from 'csv-parser';
import { Readable } from 'stream';

export const parseCSVBuffer = (buffer) => {
    return new Promise((resolve, reject) => {
        const contacts = [];
        const stream = Readable.from(buffer.toString());
        
        stream
            .pipe(csv())
            .on('data', (row) => {
                if (row.email && row.email.includes('@')) {
                    contacts.push(row);
                }
            })
            .on('end', () => resolve(contacts))
            .on('error', (err) => reject(err));
    });
};
