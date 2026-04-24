import { createTransporter, sendEmail } from '@/lib/email';
import { sleep } from '@/lib/sleep';
import { prisma } from '@/lib/prisma';

export async function POST(request) {
    const { contacts, subject, template, campaignName } = await request.json();

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        async start(controller) {
            const sendUpdate = (data) => {
                controller.enqueue(encoder.encode(JSON.stringify(data) + '\n'));
            };

            sendUpdate({ type: 'log', message: 'Initializing campaign in database...', level: 'INFO' });
            
            try {
                const name = campaignName?.trim() || `Campaign — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`;
                
                const campaign = await prisma.campaign.create({
                    data: { name, subject, template, status: 'SENDING' }
                });

                sendUpdate({ type: 'log', message: `Campaign "${name}" created. Starting dispatch for ${contacts.length} recipients...`, level: 'INFO' });

                const transporter = createTransporter();
                
                for (let i = 0; i < contacts.length; i++) {
                    const contact = contacts[i];
                    
                    // Check suppression list
                    const suppressed = await prisma.suppressionList.findUnique({
                        where: { email: contact.email }
                    });

                    if (suppressed) {
                        const dbRecipient = await prisma.recipient.create({
                            data: {
                                email: contact.email,
                                name: contact.name || 'there',
                                campaignId: campaign.id,
                                status: 'FAILED',
                                error: 'Suppressed (Unsubscribed)'
                            }
                        });
                        sendUpdate({ type: 'log', message: `Skipped ${contact.email} (Unsubscribed)`, level: 'warning' });
                        sendUpdate({ type: 'progress', current: i + 1, total: contacts.length });
                        continue;
                    }
                    
                    const dbRecipient = await prisma.recipient.create({
                        data: {
                            email: contact.email,
                            name: contact.name || 'there',
                            campaignId: campaign.id,
                            status: 'PENDING'
                        }
                    });

                    sendUpdate({ type: 'log', message: `[${i+1}/${contacts.length}] Sending to ${contact.email}...`, level: 'info' });
                    
                    const result = await sendEmail(transporter, contact, subject, template, dbRecipient.id);
                    
                    await prisma.recipient.update({
                        where: { id: dbRecipient.id },
                        data: {
                            status: result.success ? 'SENT' : 'FAILED',
                            error: result.success ? null : result.error
                        }
                    });

                    if (result.success) {
                        sendUpdate({ type: 'log', message: `Delivered to ${contact.email}`, level: 'success' });
                    } else {
                        sendUpdate({ type: 'log', message: `Failed: ${contact.email} — ${result.error}`, level: 'error' });
                    }

                    sendUpdate({ type: 'progress', current: i + 1, total: contacts.length });

                    if (i < contacts.length - 1) {
                        const delay = Math.floor(Math.random() * 3000) + 2000;
                        await sleep(delay);
                    }
                }
                
                await prisma.campaign.update({
                    where: { id: campaign.id },
                    data: { status: 'COMPLETED' }
                });

                sendUpdate({ type: 'log', message: `All ${contacts.length} emails processed. Campaign complete.`, level: 'success' });
                sendUpdate({ type: 'done', campaignId: campaign.id });
            } catch (error) {
                sendUpdate({ type: 'log', message: `Critical error: ${error.message}`, level: 'error' });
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
