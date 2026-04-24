import { getTransporters, sendEmail } from '@/lib/email';
import { sleep } from '@/lib/sleep';
import { prisma } from '@/lib/prisma';

export async function POST(request, { params }) {
    const { id } = await params;
    const { attachments = [] } = await request.json(); // If attachments are sent, or we can fetch them if saved. Wait, currently attachments are just paths. We can pass them from UI.

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        async start(controller) {
            let isDisconnected = false;
            const sendUpdate = (data) => {
                if (isDisconnected) return;
                try { 
                    controller.enqueue(encoder.encode(JSON.stringify(data) + '\n')); 
                } catch (e) {
                    isDisconnected = true;
                }
            };

            try {
                // Fetch Campaign
                const campaign = await prisma.campaign.findUnique({ where: { id } });
                if (!campaign) {
                    sendUpdate({ type: 'log', message: 'Campaign not found.', level: 'error' });
                    return controller.close();
                }

                // Update Status to SENDING
                await prisma.campaign.update({ where: { id }, data: { status: 'SENDING' } });

                // Fetch Pending Recipients
                const pendingRecipients = await prisma.recipient.findMany({
                    where: { campaignId: id, status: 'PENDING' }
                });

                if (pendingRecipients.length === 0) {
                    sendUpdate({ type: 'log', message: 'No pending recipients found. Campaign might be complete.', level: 'info' });
                    await prisma.campaign.update({ where: { id }, data: { status: 'COMPLETED' } });
                    sendUpdate({ type: 'done', campaignId: campaign.id });
                    return controller.close();
                }

                const transporters = getTransporters();
                if (transporters.length === 0) {
                    throw new Error("No SMTP credentials configured in environment variables.");
                }

                sendUpdate({ type: 'log', message: `Resuming dispatch for ${pendingRecipients.length} recipients. Loaded ${transporters.length} SMTP accounts.`, level: 'INFO' });
                
                for (let i = 0; i < pendingRecipients.length; i++) {
                    if (request.signal.aborted || isDisconnected) {
                        console.log('Client disconnected. Aborting dispatch loop.');
                        break;
                    }

                    const dbRecipient = pendingRecipients[i];
                    
                    const currentSender = transporters[i % transporters.length];
                    sendUpdate({ type: 'log', message: `[${i+1}/${pendingRecipients.length}] Sending to ${dbRecipient.email} (via ${currentSender.email})...`, level: 'info' });
                    
                    // We need the contact object for personalization
                    let contact = { email: dbRecipient.email, name: dbRecipient.name };
                    if (dbRecipient.metadata) {
                        try {
                            contact = JSON.parse(dbRecipient.metadata);
                        } catch (e) {
                            console.error('Failed to parse recipient metadata', e);
                        }
                    }
                    
                    const result = await sendEmail(currentSender.transporter, contact, campaign.subject, campaign.template, dbRecipient.id, attachments, currentSender.email);
                    
                    await prisma.recipient.update({
                        where: { id: dbRecipient.id },
                        data: {
                            status: result.success ? 'SENT' : 'FAILED',
                            error: result.success ? null : result.error
                        }
                    });

                    if (result.success) {
                        sendUpdate({ type: 'log', message: `Delivered to ${dbRecipient.email}`, level: 'success' });
                    } else {
                        sendUpdate({ type: 'log', message: `Failed: ${dbRecipient.email} — ${result.error}`, level: 'error' });
                    }

                    sendUpdate({ type: 'progress', current: i + 1, total: pendingRecipients.length });
                    
                    // Emit live stats
                    const sent = await prisma.recipient.count({ where: { campaignId: campaign.id, status: 'SENT' } });
                    const failed = await prisma.recipient.count({ where: { campaignId: campaign.id, status: 'FAILED' } });
                    const opened = await prisma.recipient.count({ where: { campaignId: campaign.id, openedAt: { not: null } } });
                    const remaining = pendingRecipients.length - (i + 1);
                    sendUpdate({ type: 'stats', stats: { sent, failed, opened, remaining } });

                    if (i < pendingRecipients.length - 1) {
                        const delay = Math.floor(Math.random() * 3000) + 2000;
                        await sleep(delay);
                    }
                }
                
                // Final check, are there any more pending? (Maybe added during execution, unlikely)
                const finalPending = await prisma.recipient.count({ where: { campaignId: id, status: 'PENDING' } });
                if (finalPending === 0) {
                    await prisma.campaign.update({ where: { id }, data: { status: 'COMPLETED' } });
                    sendUpdate({ type: 'log', message: `All emails processed. Campaign complete.`, level: 'success' });
                    sendUpdate({ type: 'done', campaignId: campaign.id });
                } else {
                    sendUpdate({ type: 'log', message: `Batch complete, but ${finalPending} still pending.`, level: 'warning' });
                    sendUpdate({ type: 'done', campaignId: campaign.id });
                }
                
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
