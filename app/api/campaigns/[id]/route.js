import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        const campaign = await prisma.campaign.findUnique({
            where: { id: id },
            include: {
                recipients: {
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        status: true,
                        error: true,
                        openedAt: true,
                        unsubscribed: true,
                    }
                }
            }
        });

        if (!campaign) {
            return NextResponse.json({ success: false, error: 'Campaign not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, campaign });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        
        await prisma.interaction.deleteMany({
            where: { recipient: { campaignId: id } }
        });

        await prisma.recipient.deleteMany({
            where: { campaignId: id }
        });

        await prisma.campaign.delete({
            where: { id }
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
