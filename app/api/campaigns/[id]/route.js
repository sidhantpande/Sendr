import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request, { params }) {
    try {
        const { id } = params;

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
                        opened: true,
                        clicked: true,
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
