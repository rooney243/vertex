import { createWriteStream } from 'fs';
import { mkdir } from 'fs/promises';
import { join, extname } from 'path';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';
import crypto from 'crypto';


export async function uploadFileLocally(file: File, subFolder: string = 'videos') {
    if (!file) throw new Error("لا يوجد ملف للرفع");

    // 1. تحديد المسارات وإنشاء المجلدات
    const uploadDir = join(process.cwd(), 'public', 'uploads', subFolder);
    await mkdir(uploadDir, { recursive: true });

    // 2. توليد اسم فريد للملف للحماية ومنع التكرار
    const fileExtension = extname(file.name); // يأخذ .pdf أو .mp4 إلخ
    const uniqueName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${fileExtension}`;
    const filePath = join(uploadDir, uniqueName);

    // 3. تحويل الملف إلى Stream للكتابة (مناسب للملفات الكبيرة)
    const arrayBuffer = await file.arrayBuffer();
    const nodeStream = Readable.from(Buffer.from(arrayBuffer));
    const writeStream = createWriteStream(filePath);

    // 4. تنفيذ عملية الكتابة قطعة بقطعة (Streaming)
    await pipeline(nodeStream, writeStream);

    // 5. إرجاع المسار الذي سيخزن في قاعدة البيانات (رابط المتصفح)
    return `/uploads/${subFolder}/${uniqueName}`;
}