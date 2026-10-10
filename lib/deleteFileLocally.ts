import fs from 'fs';
import path from 'path';

/**
 * تابع لحذف الملفات محلياً
 * @param relativePath - المسار المخزن في قاعدة البيانات (مثلاً: /uploads/file.pdf)
 */
export const deleteFileLocally = (relativePath: string | null | undefined) => {
  if (!relativePath) return;

  try {
    // 1. بناء المسار المطلق للملف
    // process.cwd() بتعطيك المجلد الرئيسي للمشروع
    // 'public' هو المجلد اللي بالعادة بنحط فيه الملفات بـ Next.js
    const absolutePath = path.join(process.cwd(), 'public', relativePath);

    // 2. التحقق من وجود الملف قبل الحذف
    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath);
    } else {
      console.warn(`⚠️ File not found, skipping: ${absolutePath}`);
    }
  } catch (error) {
    console.error("❌ Error deleting file:", error);
  }
};