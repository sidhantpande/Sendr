import { NextResponse } from 'next/server';
import { getTransporters, sendEmail } from '@/lib/email';

export async function POST(request) {
    try {
        const { to, subject, template } = await request.json();

        if (!to || !to.includes('@')) {
            return NextResponse.json({ success: false, error: 'Invalid recipient email address.' }, { status: 400 });
        }
        if (!subject?.trim()) {
            return NextResponse.json({ success: false, error: 'Subject line is required.' }, { status: 400 });
        }

        const transporters = getTransporters();
        if (transporters.length === 0) {
            return NextResponse.json({ success: false, error: 'No SMTP credentials configured.' }, { status: 500 });
        }
        
        const currentSender = transporters[0];

        // Use the sender's own name for the test contact
        const testContact = {
            email: to,
            name: 'Test Recipient',
        };

        const result = await sendEmail(currentSender.transporter, testContact, `[TEST] ${subject}`, template, null, [], currentSender.email);

        if (result.success) {
            return NextResponse.json({ success: true, messageId: result.messageId });
        } else {
            return NextResponse.json({ success: false, error: result.error }, { status: 500 });
        }
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
