import { prisma } from '@/lib/prisma';

export async function GET(request, { params }) {
    const { id } = params;

    try {
        // Record open
        await prisma.recipient.update({
            where: { id },
            data: {
                openedAt: new Date(),
                interactions: {
                    create: { type: 'OPEN' }
                }
            }
        });
    } catch (error) {
        console.error('Tracking error:', error);
    }

    // Return 1x1 transparent GIF
    const buffer = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
    
    return new Response(buffer, {
        headers: {
            'Content-Type': 'image/gif',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
    });
}
