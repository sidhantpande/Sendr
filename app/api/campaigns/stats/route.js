import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const campaigns = await prisma.campaign.findMany({
            include: {
                _count: {
                    select: { recipients: true }
                }
            },
            orderBy: { createdAt: 'desc' },
            take: 10
        });

        if (campaigns.length === 0) {
            return NextResponse.json({ success: true, stats: [] });
        }

        const stats = await Promise.all(campaigns.map(async (c) => {
            const sent = await prisma.recipient.count({ where: { campaignId: c.id, status: 'SENT' } });
            const opened = await prisma.recipient.count({ where: { campaignId: c.id, openedAt: { not: null } } });
            const clicked = await prisma.interaction.count({ where: { recipient: { campaignId: c.id }, type: 'CLICK' } });
            
            return {
                id: c.id,
                name: c.name || 'Unnamed Campaign',
                total: c._count.recipients,
                sent,
                opened,
                clicked,
                date: c.createdAt
            };
        }));

        return NextResponse.json({ success: true, stats });
    } catch (error) {
        console.error('CRITICAL DATABASE ERROR:', error);
        return NextResponse.json({ 
            success: false, 
            error: 'Database communication failure',
            details: error.message
        }, { status: 200 }); // Return 200 to ensure JSON parsing works
    }
}
