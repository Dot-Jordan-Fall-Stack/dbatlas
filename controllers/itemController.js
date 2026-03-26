const Item = require("../models/Item"); // بنستدعي الـ Model اللي بيحكي مع الداتابيز

// CREATE
exports.createItem = async (req, res) => {
  try {
    const newItem = await Item.create(req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: "خطأ في إضافة العنصر", error });
  }
};

// READ
exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "خطأ في جلب البيانات", error });
  }
};

// UPDATE
exports.updateItem = async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: "خطأ في تحديث العنصر", error });
  }
};

// DELETE
exports.deleteItem = async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "تم حذف العنصر بنجاح 🗑️" });
  } catch (error) {
    res.status(400).json({ message: "خطأ في حذف العنصر", error });
  }
};