import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request) {
    try {
        const { contacts, subject, template, campaignName } = await request.json();

        if (!contacts || contacts.length === 0) {
            return NextResponse.json({ success: false, error: 'No contacts provided.' }, { status: 400 });
        }

        const name = campaignName?.trim() || `Campaign — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`;
        
        // Create the Campaign
        const campaign = await prisma.campaign.create({
            data: { name, subject, template, status: 'DRAFT' } // Keep as DRAFT until execution starts
        });

        // Pre-fetch suppression list
        const suppressionRecords = await prisma.suppressionList.findMany({
            select: { email: true }
        });
        const suppressedEmails = new Set(suppressionRecords.map(r => r.email.toLowerCase()));

        // Prepare Recipient Records
        const recipientData = [];
        for (const contact of contacts) {
            const email = contact.email.toLowerCase();
            const nameKeys = Object.keys(contact).filter(k => k.toLowerCase().includes('name') || k.toLowerCase().includes('doctor'));
            const recipientName = contact.name || (nameKeys.length > 0 ? contact[nameKeys[0]] : 'Unknown');
            
            const metadataJson = JSON.stringify(contact);

            if (suppressedEmails.has(email)) {
                recipientData.push({
                    email: email,
                    name: recipientName,
                    metadata: metadataJson,
                    campaignId: campaign.id,
                    status: 'FAILED',
                    error: 'Suppressed (Unsubscribed)'
                });
            } else {
                recipientData.push({
                    email: email,
                    name: recipientName,
                    metadata: metadataJson,
                    campaignId: campaign.id,
                    status: 'PENDING'
                });
            }
        }

        // Bulk insert recipients
        await prisma.recipient.createMany({
            data: recipientData
        });

        return NextResponse.json({ success: true, campaignId: campaign.id });
    } catch (error) {
        console.error('Campaign creation error:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
