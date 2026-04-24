import { NextResponse } from 'next/server';
import { createTransporter, sendEmail } from '@/lib/email';

export async function POST(request) {
    try {
        const { to, subject, template } = await request.json();

        if (!to || !to.includes('@')) {
            return NextResponse.json({ success: false, error: 'Invalid recipient email address.' }, { status: 400 });
        }
        if (!subject?.trim()) {
            return NextResponse.json({ success: false, error: 'Subject line is required.' }, { status: 400 });
        }

        const transporter = createTransporter();

        // Use the sender's own name for the test contact
        const testContact = {
            email: to,
            name: 'Test Recipient',
        };

        const result = await sendEmail(transporter, testContact, `[TEST] ${subject}`, template, null);

        if (result.success) {
            return NextResponse.json({ success: true, messageId: result.messageId });
        } else {
            return NextResponse.json({ success: false, error: result.error }, { status: 500 });
        }
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
