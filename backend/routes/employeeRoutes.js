const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { create, getAll, getOne, update, delete: del } = require("../controllers/employeeController");

console.log("Employee route loaded");
router.post("/", auth, create);
router.get("/", auth, getAll);
router.get("/:id", auth, getOne);
router.put("/:id", auth, update);
router.delete("/:id", auth, del);

module.exports = router;
