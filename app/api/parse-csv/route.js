import { NextResponse } from 'next/server';
import { parseCSVBuffer } from '@/lib/csv';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const { headers, rows } = await parseCSVBuffer(buffer);

        return NextResponse.json({ success: true, headers, rows });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
