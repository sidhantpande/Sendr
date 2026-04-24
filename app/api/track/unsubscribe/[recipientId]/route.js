import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request, { params }) {
    try {
        const { recipientId } = params;

        // 1. Find the recipient
        const recipient = await prisma.recipient.findUnique({
            where: { id: recipientId }
        });

        if (!recipient) {
            return new NextResponse('Recipient not found', { status: 404 });
        }

        // 2. Mark recipient as unsubscribed
        await prisma.recipient.update({
            where: { id: recipientId },
            data: { unsubscribed: true }
        });

        // 3. Add to SuppressionList globally
        await prisma.suppressionList.upsert({
            where: { email: recipient.email },
            update: {}, // if it exists, do nothing
            create: { email: recipient.email }
        });

        // 4. Return simple HTML success page
        const html = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Unsubscribed</title>
                <style>
                    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background-color: #f9fafb; color: #111827; }
                    .container { background: white; padding: 2rem 3rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); text-align: center; max-width: 400px; }
                    h1 { margin-top: 0; font-size: 1.5rem; color: #10b981; }
                    p { color: #6b7280; margin-bottom: 0; }
                    svg { width: 48px; height: 48px; color: #10b981; margin-bottom: 1rem; }
                </style>
            </head>
            <body>
                <div class="container">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <h1>Unsubscribed Successfully</h1>
                    <p>You have been removed from this mailing list and will no longer receive these emails.</p>
                </div>
            </body>
            </html>
        `;

        return new NextResponse(html, {
            headers: { 'Content-Type': 'text/html' }
        });

    } catch (error) {
        console.error('Unsubscribe error:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
