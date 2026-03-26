const mongoose = require("mongoose"); // [cite: 145]

// بناء الهيكل (Schema) لعنصر التبرع [cite: 146, 147]
const itemSchema = new mongoose.Schema({
  title: { type: String, required: true }, // اسم الغرض (مثلاً: لابتوب) [cite: 148]
  description: { type: String, required: true }, // وصف الغرض [cite: 148]
  condition: { type: String, default: "مستعمل" }, // حالة الغرض
}, { timestamps: true }); // عشان يسجل متى انضاف الغرض تلقائياً

// تصدير النموذج عشان نستخدمه بالسيرفر [cite: 151, 152]
module.exports = mongoose.model("Item", itemSchema);