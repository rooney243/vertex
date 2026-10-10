/**
 * التابع المسؤول عن استخراج مدة الفيديو بالثواني
 * @param {File} file - ملف الفيديو المختار من الـ Input
 * @returns {Promise<number>} - بيرجع وعد (Promise) بينتهي بالرقم (المدة بالثواني)
 */
export const getVideoDuration = (file:File): Promise<number>  => {
  return new Promise<number>((resolve, reject) => {
    // 1. إنشاء عنصر فيديو وهمي بالذاكرة
    const video = document.createElement('video');
    video.preload = 'metadata';

    // 2. البروميس بينجح (Resolve) لما المتصفح يقرأ بيانات الفيديو
    video.onloadedmetadata = () => {
      // تنظيف الذاكرة من الرابط المؤقت
      window.URL.revokeObjectURL(video.src);
      
      // الحصول على المدة وتقريبها لأقرب رقم صحيح
      const duration = Math.round(video.duration);
      resolve(duration);
    };

    // 3. البروميس بيفشل (Reject) إذا كان في مشكلة بالملف
    video.onerror = () => {
      reject("Could not read video metadata. Make sure it's a valid video file.");
    };

    // 4. إنشاء رابط مؤقت للملف لفتحه برمجياً
    video.src = URL.createObjectURL(file);
  });
};