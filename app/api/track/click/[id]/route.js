import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const destinationUrl = searchParams.get('url');

    try {
        if (destinationUrl) {
            // Record click
            await prisma.interaction.create({
                data: {
                    type: 'CLICK',
                    url: destinationUrl,
                    recipientId: id
                }
            });
        }
    } catch (error) {
        console.error('Click tracking error:', error);
    }

    if (!destinationUrl) {
        return new Response('Invalid URL', { status: 400 });
    }

    return NextResponse.redirect(destinationUrl);
}
