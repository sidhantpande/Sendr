import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const type = formData.get('type') || 'image'; // 'image' or 'attachment'

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file received.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename to prevent directory traversal
    const safeFilename = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '');
    const uniqueFilename = `${Date.now()}-${safeFilename}`;

    let uploadDir;
    let urlPath;
    let filePath;

    if (type === 'image') {
      uploadDir = join(process.cwd(), 'public', 'uploads', 'images');
      urlPath = `/uploads/images/${uniqueFilename}`;
      filePath = join(uploadDir, uniqueFilename);
    } else {
      uploadDir = join(process.cwd(), 'uploads', 'attachments');
      urlPath = filePath = join(uploadDir, uniqueFilename);
    }

    // Ensure directory exists
    await mkdir(uploadDir, { recursive: true });
    
    await writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: type === 'image' ? urlPath : undefined,
      path: type === 'attachment' ? filePath : undefined,
      filename: file.name
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ success: false, error: 'File upload failed.' }, { status: 500 });
  }
}
