const express = require("express");
const router = express.Router(); // لإنشاء موجه مسارات [cite: 1040, 1041]
const itemController = require("../controllers/itemController"); // استدعاء الـ Controller [cite: 1042, 1043]

// ربط الروابط بالوظائف [cite: 1045, 1046, 1047, 1048]
router.post("/", itemController.createItem);
router.get("/", itemController.getAllItems);
router.put("/:id", itemController.updateItem);
router.delete("/:id", itemController.deleteItem);

module.exports = router; // [cite: 1049]