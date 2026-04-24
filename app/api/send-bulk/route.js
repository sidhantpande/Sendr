import { createTransporter, sendEmail } from '@/lib/email';
import { sleep } from '@/lib/sleep';

export async function POST(request) {
    const { contacts, subject, template } = await request.json();

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        async start(controller) {
            const sendUpdate = (data) => {
                controller.enqueue(encoder.encode(JSON.stringify(data) + '\n'));
            };

            sendUpdate({ type: 'log', message: 'Initializing SMTP Transporter...', level: 'INFO' });
            
            try {
                const transporter = createTransporter();
                
                for (let i = 0; i < contacts.length; i++) {
                    const contact = contacts[i];
                    sendUpdate({ type: 'log', message: `Sending to ${contact.email}...`, level: 'INFO' });
                    
                    const result = await sendEmail(transporter, contact, subject, template);
                    
                    if (result.success) {
                        sendUpdate({ type: 'log', message: `Successfully sent to ${contact.email}`, level: 'SUCCESS' });
                    } else {
                        sendUpdate({ type: 'log', message: `Failed for ${contact.email}: ${result.error}`, level: 'ERROR' });
                    }

                    sendUpdate({ type: 'progress', current: i + 1, total: contacts.length });

                    if (i < contacts.length - 1) {
                        const delay = Math.floor(Math.random() * 3000) + 2000;
                        await sleep(delay);
                    }
                }
                
                sendUpdate({ type: 'log', message: 'All emails processed!', level: 'SUCCESS' });
            } catch (error) {
                sendUpdate({ type: 'log', message: `Critical Error: ${error.message}`, level: 'ERROR' });
            } finally {
                controller.close();
            }
        }
    });

    return new Response(stream, {
        headers: {
            'Content-Type': 'application/x-ndjson',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}
