import csv from 'csv-parser';
import { Readable } from 'stream';

export const parseCSVBuffer = (buffer) => {
    return new Promise((resolve, reject) => {
        const rows = [];
        let headers = [];

        const stream = Readable.from(buffer.toString());
        
        stream
            .pipe(csv())
            .on('headers', (headerList) => {
                headers = headerList;
            })
            .on('data', (row) => {
                rows.push(row);
            })
            .on('end', () => resolve({ headers, rows }))
            .on('error', (err) => reject(err));
    });
};
